# tududi 改修作業指示書

<!-- 未着手・進行中のタスクをここに記載する -->
<!-- 完了したタスクは tududi_tasks_done.md に移動すること -->

## 常に守ること: 本家バージョンを取り込んだとき

- **`build.sh`（リポジトリ直下）はコンテナイメージを作るスクリプト。** 本家の新しいバージョンを取り込んで `main-yoshiaki` に入れたら、`build.sh` の `registry.gskraft.com/tududi:<バージョン>` のタグ（build と push の2か所）を、そのバージョンに書き換える（例: v2.1.7 → `2.1.7`）
- 新サーバー用の compose（`docker-compose.v2-server.yml`、リポジトリ直下、git 管理外）の `image:` も同じタグにそろえる
- **`env.v2-server.example`（リポジトリ直下、git 管理外）** は新サーバー用 `.env` のサンプル。本家の `.env.example` に新しい必須の変数や、移行に関わる変数が増えたら、こちらにも足す

## タスク28: 本家 v2 への移行（SQLite → PostgreSQL）

- **作成日**: 2026-11-24
- **目標**: 本家 v2.1.7（2026-12-13 時点の最新。当初は v2.1.3）に独自機能を載せ、本番を PostgreSQL に移す
- **前提**: 本番は v1.14.0 ＋ 独自変更で、SQLite（`tududi_db`）で動いている
- **方針（2026-11-24 決定）**: まず今のサーバーを v1.15.1 に上げる。v2 は新しいサーバーを立て、compose 同梱の `postgres:16-alpine` で動かし、データを移す

### 調査で分かったこと

- **v2 は既存の SQLite をそのまま引き継げない。** JSON バックアップでエクスポートし、新しい PostgreSQL の環境にインポートする（本家 `docs/30-moving-to-postgres.md`）
- **最後の 1.x は v1.15.1。v1.15 は移行のための中継版。** v1.14 のエクスポートには、コメント・リアクション・タスクの関連・デイリープラン・カレンダーフィード・Webhook・並び順が入らない（v1.15.0 の `e1280ee8` で追加された）。v1.15 は本家 main とは別のブランチにある
- **v2 は空の DB をモデルから作る**（`backend/scripts/db-prepare.js`）
  - `sequelize.sync()` を実行し、`migrations/` と `migrations/archive/` のファイル名をすべて適用済みとして記録する
  - 独自カラム（`work_hours`, `unit_price`, `default_unit_price`, `matrix_*`, `matrix_recovery_key`）はすべてモデルにある。なので独自マイグレーションは**実行しなくても**、新しい DB にカラムができる
  - 既存の DB では、`archive` 内で名前順が最後のファイルが適用済みかを確かめている。`yoshiaki21-*` を `archive` に移すと、名前順の最後が独自マイグレーションになる。新規 DB だけを使う今回の手順では問題ない
- **インポート後は、すべての行の数値 ID が振り直される。** Matrix の暗号ストアは `matrix-store/<userId>` という数値 ID のフォルダなので、新しい ID に合わせて名前を変える必要がある
  - （2026-12-15 追記）実際の移行では、ストアをコピーする方法は失敗した。Matrix は新しいデバイス ID と空のストアで始め直す（段階3 手順5）
- **v2 には `DB_FILE` が無い。** `matrixClient.js` はストアの場所を `DB_FILE` のディレクトリから決めているので、このままだとコンテナ内の `backend/db` に置かれ、再起動で消える
- **本家の Dockerfile は `node:22-alpine`。** 独自版は Node 24 が必須で、タスク5の判断で glibc（Debian）を使っている
- **独自変更と本家 v1.14 → v2.1.3 の変更が重なるファイルは 21 個**
  - インフラ: `Dockerfile`, `docker-compose.yml`, `scripts/docker-entrypoint.sh`, `.github/workflows/{ci,upgrade-docker}.yml`, `package.json`, `.gitignore`
  - backend: `app.js`, `models/notification.js`, `modules/projects/{repository,service}.js`, `modules/tasks/{routes,taskScheduler}.js`, `services/userDataTransfer.js`, `tests/integration/backup-roundtrip.test.js`
  - frontend: `Notes.tsx`, `Profile/types.ts`, `Project/{ProjectDetails,ProjectItem}.tsx`, `Task/TaskModal.tsx`, `entities/Project.ts`
- 独自の backend コードに SQLite 固有の SQL は無い。`work_hours` は FLOAT なので、PostgreSQL でも数値のまま返る（DECIMAL だと文字列になるが、該当しない）

### 段階1: v1.15.1 を取り込む（中継版）

1. ブランチ `merge-upstream-v1.15.1` を作り、`upstream/v1.15.1` をマージする（本家側の差分は 50 ファイル）
2. コンフリクトは `userDataTransfer.js`, `projects/service.js`, `package.json` の3つ。`// yoshiaki21:` の箇所を残す
3. `backup-roundtrip.test.js` で独自項目が往復することを確かめ、lint・tsc・backend・frontend のテストを通す
4. 本番に反映して動作を確かめる。この段階の DB はまだ SQLite のまま
   - v1.14.0 → v1.15.1 では、マイグレーション・モデル・Dockerfile・起動スクリプトに変更が無い。なので、独自イメージを作り直してタグを上げ、コンテナを入れ替えるだけで済む（`build.sh` のタグを `1.15.1` にする）
   - 念のため、入れ替え前に `tududi_db` をコピーしておく
5. 本番で、管理者アカウントからバックアップを1つエクスポートし、段階2の試験データにする（本番移行用のエクスポートは段階3で取り直す）

**進捗 (2026-11-24)**
- 1〜3 済み: `merge-upstream-v1.15.1` に `d5a869a9` としてマージ。コンフリクトは出ず自動マージ。`// yoshiaki21:` の 7 か所はすべて残っている
- 検証（Node 24）: lint エラー 0、tsc OK、backend 全スイート通過、frontend は既知の 3 件（MermaidDiagram / roleLabels / MarkdownRenderer.publicLinks）のみ失敗。試験イメージを空の DB で起動し、独自マイグレーション 9 件の適用、`Server running`、`/api/health` 200、バージョン `v1.15.1` を確認
- 4・5 済み: 本番を v1.15.1 に入れ替え、バックアップ `tududi-backup/tududi-backup-1.15.1-2026-11-24.json` を取得。独自項目（人工単価・Matrix 設定・リカバリーキー・作業時間）が入っていることを確認。**段階1 完了**

### 段階2: v2.1.3 を取り込む

ブランチ `merge-upstream-v2.1.3` を作り、`upstream/v2.1.3` をマージする。

- **Dockerfile**: v2 版をもとに、ベースを `node:24-trixie-slim` にする。`apk` → `apt-get`、`su-exec` → `gosu` など、タスク5と同じ置き換えをする。v2 で SQLite 関連が消えたので、その部分は v2 版に合わせる
  - alpine に戻すとコンフリクトは減る。crypto-nodejs 0.6.1 以降には musl 用のバイナリもあるが、SDK 本体が glibc を要求するかは未検証。今回は対象外とする
- **マイグレーション**: `backend/migrations/yoshiaki21-*`（9 ファイル）を `backend/migrations/archive/` に移す。v2 の新規 DB ではモデルから作られるので不要になる
  - v2 以降に独自マイグレーションを追加するときは、これまでどおり `migrations/` に `yoshiaki21-` 付きで置く（新規 DB では適用済みとして記録され、既存 DB では実行される）
  - MY_CLAUDE.md のマイグレーション命名規則にこの点を書き足す
- **Matrix の暗号ストア**: `matrixClient.js` のストアの場所を環境変数 `MATRIX_STORE_DIR` で指定できるようにする（Docker での既定値は `/app/matrix-store`）。`DB_FILE` を使う分岐と、旧 `data/matrix-store` からの移動処理は消す
- **docker-compose.yml**: v2 版（postgres サービス付き）をもとに、`build:` と `image: registry.gskraft.com/tududi:...` の行を戻す。`./matrix-store:/app/matrix-store` のボリュームを足す
- **docker-entrypoint.sh**: v2 版をもとに、Debian 用の置き換え（`userdel` / `groupdel` / `gosu`）を入れ直す。`/app/matrix-store` の所有者も揃える
- **CI**: v2 の PostgreSQL 構成のまま、`node-version` を 24 にする
- **userDataTransfer.js**: v2 版に `// yoshiaki21:` の変更を入れ直す（エクスポートとインポートの両方）
- **backend の残り**: `app.js`（Matrix とクリーンアップのルート登録、Matrix ポーリングの開始）、`models/notification.js`（matrix チャネル）、`projects/*`（工数・金額）、`tasks/*`。v2 版に独自の追加を載せ直す
- **frontend**: 「本家版をもとに独自機能を移植する」方針（MY_CLAUDE.md）に沿って、6 ファイルを解決する
- **開発環境**: テストに PostgreSQL が必要になる。`podman run -d -p 5432:5432 -e POSTGRES_PASSWORD=... postgres:16-alpine` で立てて、`DATABASE_URL` を設定する
- **確認**
  - lint、tsc、backend・frontend のテストを PostgreSQL 上で通す
  - `backup-roundtrip` で、v1.15.1 のエクスポートを v2 にインポートしても独自項目が残ることを確かめる（段階1で作ったファイルを fixture にする）
  - 試験コンテナが Node 24 と PostgreSQL で起動すること

**進捗 (2026-11-24)**
- 済み: `merge-upstream-v2.1.3` に v2.1.3 をマージ。上の項目はすべて対応した
  - コンフリクト 9 件: CI・`config.js`・`backup-linked-records.test.js`・`package-lock.json` は本家版（lock は Matrix の依存を足して作り直し）、`upgrade-docker.yml` は削除、`package.json` は本家版に Matrix の依存2つを戻した、`projects/service.js`・`userDataTransfer.js` は両方を残した、Dockerfile は本家版から作り直した
  - v1.15 にだけあった変更（SQLite 終了バナー、`/api/admin/database`、CHANGELOG、翻訳）がマージで残っていたので、v2 版に戻した。独自変更のあるファイルは、v2 との差が独自の追加分だけであることを確認
- 検証（Node 24 ＋ PostgreSQL 16）
  - lint エラー 0、tsc OK、backend 325 スイート 4543 件すべて通過、frontend は既知の 3 件（MermaidDiagram / roleLabels / MarkdownRenderer.publicLinks）のみ失敗
  - 空の DB で `db-prepare` → スキーマ作成とベースライン記録 180 件
  - 段階1のバックアップを空の v2 DB に取り込み: プロジェクト 15・タスク 108・ノート 25・添付 3（ファイルも実在）・作業時間 54 件 306h・Matrix 設定 7 項目・通知設定の matrix がすべて一致。リカバリーキーは本番の `TUDUDI_SESSION_SECRET` でないと復号できない（想定どおり）
  - 試験イメージ: Node 24.22.3 で起動、`/api/health` 200、バージョン `v2.1.3`、Matrix のモジュール読み込み OK、暗号ストアが `/app/matrix-store/<userId>` に作られる
- ~~未決~~（2026-12-13 解決）: v2 の新しいノート一覧（表、`NotesOverview.tsx`）は独自の「プロジェクトに属さないノートだけ表示」を通らない

### 段階2b: v2.1.7 を取り込む

v2.1.4〜2.1.7 に、移行に関わる修正が入ったため、移行の前に取り込む（2026-12-13 決定）。
- #2114: バックアップのインポートで、コメント・関連・フィードの日付を保つ
- #2141: `TUDUDI_ENCRYPTION_KEY` と起動時の鍵チェック。`TUDUDI_SESSION_SECRET` が旧サーバーと違うと起動しない
- #2139: entrypoint で PGID を使う。独自版は `gosu "$TARGET_USER:$TARGET_GROUP"` にした

**進捗 (2026-12-13)**
- `merge-upstream-v2.1.7`（`merge-upstream-v2.1.3` から作成）に v2.1.7（`4edd209e`）をマージし、`main-yoshiaki` に直接マージ
  - コンフリクトは2件。`userDataTransfer.js` は本家の `settingsObject(bu.keyboard_shortcuts)` と独自項目の両方を残した。`docker-entrypoint.sh` は gosu のまま `user:group` を渡す形にした
  - 本家の新しいテスト `tests/unit/scripts/docker-entrypoint.test.js` は、gosu の行を見るように書き換えた
  - `package-lock.json` は自動マージのまま `npm ci` が通った（node-cron 4.6.0、Matrix の依存2つあり）
- ノート一覧は v2 に合わせる（決定）。`Notes.tsx` の独自フィルタを消し、本家と同じにした。プロジェクトに属さないノートだけ見るときは、表の「プロジェクトなし」で絞る
- 検証（Node 24 ＋ PostgreSQL 16）
  - lint エラー 0、tsc OK、backend 328 スイート 4565 件すべて通過、frontend は既知の 3 件のみ失敗
  - 試験イメージ `localhost/tududi:2.1.7-test`: Node 24.24.0 で起動、`/api/health` 200、バージョン `v2.1.7`、node が PUID:PGID（1001:1002）で動く、`/app/matrix-store` は app の所有で 700
  - 段階1のバックアップを空の DB にインポート: プロジェクト 15・タスク 108・ノート 25・添付 3（ファイルも実在）・作業時間 54 件 306h・既定の人工単価 25000・Matrix 設定 7 項目・通知設定の matrix がすべて一致
  - API からインポートするときは、先に `GET /api/csrf-token` で取ったトークンを `x-csrf-token` ヘッダーで送る（無いと止まる）

### 段階3: 新しいサーバーに v2.1.7 を立てて移す

1. 新しいサーバーを準備する
   - ZFS のデータセットを作る（構成は `docker-compose.v2-server.yml` の冒頭）
     - `tank/tududi`（`/srv/tududi`）: `compression=lz4 atime=off xattr=sa`
     - `pgdata`: `recordsize=16K`、`uploads`: `recordsize=1M`、`backups`: `recordsize=1M compression=zstd`、`matrix-store`: 既定のまま
   - `docker-compose.v2-server.yml` を `/srv/tududi/docker-compose.yml` として置く（イメージは `build.sh` で作った `registry.gskraft.com/tududi:2.1.7`）
   - `env.v2-server.example` をもとに `/srv/tududi/.env` を作る
     - `TUDUDI_SESSION_SECRET` は**旧サーバーと同じ値**（違うと v2.1.6 以降は起動しない。リカバリーキー・カレンダーフィード・Webhook の復号にも必要）
     - `TUDUDI_USER_EMAIL` は**旧サーバーの管理者と同じ**（エクスポートした管理者のデータが、この管理者に割り当てられる）
     - `DB_PASSWORD`、`TUDUDI_USER_PASSWORD` は新しく決める。`PUID` / `PGID` は新サーバーのユーザーに合わせる
     - `TUDUDI_ENCRYPTION_KEY` は設定しない。後から足すときも `TUDUDI_SESSION_SECRET` は消さない
2. `docker compose up -d` で起動し、`Server running on port 3002` が出るまで待つ。この時点では Matrix を設定しない
3. 旧サーバー（v1.15.1）で、管理者アカウントからバックアップをエクスポートする。旧サーバーは止めずに残す
4. 新しいサーバーに管理者でログインし、`/backup` からインポートする
5. Matrix は**新しいデバイス ID と空の暗号ストアで始め直す**（旧サーバーのストアはコピーしない）
   - 旧サーバーの Matrix を止める（プロフィール → Matrix タブの Stop）
   - 新しいサーバーの Matrix タブで Stop し、`/srv/tududi/matrix-store/<userId>` があれば別名に退避する
   - bot で、まだ使っていないデバイス ID を指定してログインし、トークンを取る（MAS でも `m.login.password` で取れる）
     ```sh
     curl -s -X POST https://matrix.gskraft.com/_matrix/client/v3/login \
       -H 'Content-Type: application/json' \
       -d '{"type":"m.login.password","identifier":{"type":"m.id.user","user":"tududi_bot"},"password":"<botのパスワード>","device_id":"<新しいデバイスID>","initial_device_display_name":"tududi v2"}'
     ```
   - Access Token に新しいトークンを入れて **Save** → **Start**（ログに `with device ID: <新しいデバイスID>` が出る）→ **Verify Now**（リカバリーキーで署名し、verified になる）
   - 使わなくなった古いデバイスは、Element に bot でログインしてセッション一覧からログアウトする（MAS の管理画面でもよい）
6. 確認する
   - Matrix: 保存済みトークンでの Test Connection、テストサマリーの送信、メンションの受信（Inbox に入る）、E2EE の復号、クロス署名が検証済みであること
   - 工数・金額の表示、添付ファイル、繰り返しタスク
   - `./backups/db` に pg_dump のファイルができていること（`backup` サービスは compose で有効にしてあり、起動直後に1回目を取る）
7. 切り替える
   - 切り替えの前に `zfs snapshot -r tank/tududi@cutover` を取る
   - リバースプロキシか DNS で `tududi.gskraft.com` を新しいサーバーに向ける
8. 作り直す: API トークン、二段階認証、SSO の紐付け、CalDAV、プッシュ通知（本家の手順書にある一覧のとおり）。メール・Telegram・AI を使っていたなら `.env` に戻す

**進捗 (2026-12-15)**
- 新しいサーバーで Matrix の受信だけができなかった。送信（テストサマリー）はできた
- 原因
  - インポートで移した bot のトークンは、すでに無効だった（`M_UNKNOWN_TOKEN: Token is not active`）。トークンを取り直して保存した
  - サーバーに登録されたデバイス `TUDUDI_BOT` の鍵と、旧サーバーから移したストアの鍵（`zcS1DxCC/...`）が違った（`/keys/query` で確認）。暗号ストアを移す前に、空のストアで一度起動して鍵が上がったためと見られる。Element はサーバーの鍵に向けて部屋の鍵を送るので、bot は `Can't find the room key` で復号できなかった
  - 送信は bot が自分で鍵を作るので成功する。クロス署名の「Device is still not trusted after confirming the identity」も同じ食い違いが原因
- 対処: 新しいデバイス ID `TUDUDI_BOT2` でログインしてトークンを取り直し、ストアを退避して空から起動、Verify Now。受信と verified を確認。手順5をこのやり方に書き換えた
- 残り: 古いデバイス `TUDUDI_BOT` のログアウト、退避したストア（`matrix-store/1.old-*`）の削除
- ノートの画像1件がリンク切れになった（添付ファイルの一覧には出る）
  - 原因: 独自実装時代（v1.14.0 より前）に貼った画像は、本文に `/api/uploads/notes/<ファイル>` と書かれている。v1.14.0 の取り込みで保存先が本家の `note-files/` になり、`yoshiaki21-20261111000001-migrate-attachment-dirs.js` がファイルを**コピー**して `notes/` にも残したので、旧サーバーでは表示できていた
  - v2 のインポートは、添付を正式な保存先（`note-files/`）にだけ書き出し、本文のリンクはファイル名だけを置き換える（`userDataTransfer.js` の `relinkNoteContent`）。互換用の `notes/` はバックアップに入らないので、リンクが `/api/uploads/notes/<新しい名前>` のまま切れた
  - v2 の仕様変更ではない。バックアップで該当したのはノート1件だけ（プロジェクトの説明・タスクには無し）。添付し直して解決。v2 で貼った画像は `/api/uploads/note-files/...` なので起きない
  - 今後また古いバックアップを読み込むときは、インポート後に `update notes set content = replace(content, '/api/uploads/notes/', '/api/uploads/note-files/') where content like '%/api/uploads/notes/%';` で直せる（プロジェクトの説明なら `/api/uploads/projects/` → `/api/uploads/project-files/`）

### 戻すとき

- 旧サーバーは v1.15.1 のまま残っているので、向き先を戻せば旧環境に戻る
- 戻すときは、新しいサーバーの Matrix を止めてから、旧サーバーの Matrix を Start する
  - 旧サーバーが持っている bot のトークンはすでに無効なので、旧サーバーでも手順5と同じく、新しいデバイス ID でトークンを取り直し、空のストアで始めてから Verify Now する
- 新しいサーバーで追加・変更したデータは旧サーバーには戻らない。切り替えの直後は様子を見る期間を短くする
