# よしあき - tududi 個人設定

## マイグレーション命名規則
新規マイグレーションは必ず `yoshiaki21-` プレフィックスを付ける。
例: `yoshiaki21-20260601000001-description.js`
- ASCII順で上流マイグレーションの後に実行される
- 上流ファイルを直接修正する場合はファイル名を変更しない
- v2 以降: 1.x 時代の独自マイグレーション 9 件は `backend/migrations/archive/` に移した（実行されない）。新しい DB はモデルから作られるので、**カラムを足すときはモデルとマイグレーションの両方に書く**。新規マイグレーションは従来どおり `backend/migrations/` に `yoshiaki21-` 付きで置く（新規 DB では適用済みとして記録され、既存 DB では実行される）
- `archive/` の名前順で最後のファイルが、v2 の「最後の 1.x を通ったか」の判定に使われる（`scripts/db-prepare.js`）。今は `yoshiaki21-20261112000001-add-matrix-recovery-key.js`。新規 DB だけで運用するなら影響なし

## 実装上の共通ルール
- `safeAddColumns` のテーブル名は**小文字**で渡す（`'tasks'`, `'projects'`, `'users'`）
- 人工単価の優先順位: `project.unit_price ?? user.default_unit_price ?? 25000`
- 8時間 = 1人工
- Docker ベースイメージ: `node:24-trixie-slim`（Element 版 matrix-bot-sdk が Node >= 24 と glibc を必須とする。本家は `node:22-alpine` のため、本家マージ時は Dockerfile を本家版から作り直し、`apt-get` / `gosu` / `groupadd`・`useradd` に置き換え、CI の Node バージョン行を 24 に保つ）
- `scripts/docker-entrypoint.sh` の最後は `exec gosu "$TARGET_USER:$TARGET_GROUP" ...`（本家は `su-exec`）。本家のテスト `backend/tests/unit/scripts/docker-entrypoint.test.js` は gosu を見るように書き換えてある
- Matrix 暗号ストアの場所は `MATRIX_STORE_DIR`（Docker では `/app/matrix-store`、compose で `./matrix-store` をマウント）。未設定なら `backend/db/matrix-store`
- v2 以降のテストには PostgreSQL が要る: `podman run -d --name tududi-pg-test -e POSTGRES_USER=tududi -e POSTGRES_PASSWORD=tududi -e POSTGRES_DB=tududi_test -p 127.0.0.1:55432:5432 postgres:16-alpine`、テスト用の node コンテナは `--network host -e DATABASE_URL=postgres://tududi:tududi@127.0.0.1:55432/tududi_test` で起動
- Matrix SDK は `@vector-im/matrix-bot-sdk`（Element 版）。`@matrix-org/matrix-sdk-crypto-nodejs` は SDK と同じ範囲で直接依存にする（SDK の `RustSdkCryptoStoreType` は型だけで実行時 undefined のため、`StoreType` を crypto-nodejs から直接 require している）

## タスク状況
| # | タイトル | 状態 |
|---|---------|------|
| 1 | Markdownチェックボックス修正 ＋ ダブルクリック編集 | ✅完了 |
| 2 | Matrix 連携機能の実装 | ✅完了 |
| 3 | Markdownチェックボックス更新時の Toast 抑制 | ✅完了 |
| 4 | マイグレーション衝突回避プレフィックス導入 | ✅完了 |
| 5 | Dockerfile Alpine → Debian slim 移行 | ✅完了 |
| 6 | Dockerfile ベースイメージ trixie-slim に修正 | ✅完了 |
| 7 | Matrix E2EE 対応 | ✅完了 (2026-05-30) |
| 8 | matrixPoller.js Stop/Start 動作修正 | ✅完了 |
| 9 | MatrixTab UI改善 | ✅完了 |
| 10 | 工数管理機能追加 | ✅完了 (2026-05-31) |
| 11 | 人工単価入力欄スピナー非表示 | ✅完了 (2026-05-31) |
| 12 | プロジェクト概要欄をタブ切り替え式に変更 | ✅完了 (2026-05-31) |
| PR#3 | 共通MarkdownEditorコンポーネント（ツールバー＋画像D&D） | ✅完了 (2026-05-31) |
| PR#2 | プロジェクト添付ファイル機能 | ✅完了 (2026-05-31) |
| PR#4 | ノートに添付ファイルタブ追加 | ✅完了 (2026-05-31) |
| PR#1 | プロジェクト一覧への作業時間・金額表示 | ✅完了 (2026-05-31) |
| 13 | プロジェクト概要欄チェックボックス操作不能バグ修正 | ✅完了 (2026-05-31) |
| 14 | MarkdownEditorクリップボード貼り付け画像アップロード | ✅完了 (2026-05-31) |
| 15 | ノート編集モードにMarkdownEditorツールバーを追加 | ✅完了 (2026-05-31) |
| 16 | プロジェクトバナー期限表示＋モーダル説明欄削除 | ✅完了 (2026-06-01) |
| 17 | 添付ファイル孤立クリーンアップ（Phase 1削除時即時 + Phase 2手動ボタン） | ✅完了 (2026-06-01) |
| 18 | ノートプレビューエリアをダブルクリック編集に変更 | ✅完了 (2026-06-03) |
| 22 | Matrix連携 — pill メンション部分を inbox から除去 | ✅完了 (2026-06-04) |
| 23 | Matrix E2EE 復号不具合修正 | ✅完了 (2026-06-10) |
| 24 | 本家 v1.14.0 取り込み | ✅完了 (2026-11-12, `merge-upstream-v1.14.0`) |
| 25 | バックアップのエクスポート/インポートに独自データを含める | ✅完了 (2026-11-12) |
| 26 | Node 24 化 ＋ Element 版 matrix-bot-sdk へ移行 | ✅完了 (2026-11-24) |
| 27 | Matrix リカバリーキー欄とクロス署名 | ✅完了 (2026-11-24) |
| 28 | 本家 v2 への移行 | 🔄段階1 本番反映済み・段階2 v2.1.7 まで取り込み、`main-yoshiaki` にマージ (2026-12-13)。段階3（新サーバーへ移行）待ち |

## 本家との同期状況
- 取り込み済み: **v2.1.7** (`4edd209e`) が `main-yoshiaki`（2026-12-13、`merge-upstream-v2.1.7`）。本番はまだ v1.15.1 / SQLite。v2 への移行手順は `tududi_tasks.md` のタスク28
- 本家のバージョンを取り込んだら、`build.sh`（リポジトリ直下のイメージ作成スクリプト）のタグをそのバージョンに書き換える。新サーバー用 `.env` のサンプルは `env.v2-server.example`、compose は `docker-compose.v2-server.yml`（どちらも git 管理外）。詳しくは `tududi_tasks.md` 冒頭の「常に守ること」
- 本家のタグはローカルに `upstream/v1.15.1`, `upstream/v2.*` として取り込んである（remote は未登録。`git fetch https://github.com/chrisvel/tududi.git ...` で取得）
- ローカルには Node が無い。検証は `podman run --rm -v "$PWD":/app:Z -v /dev/null:/app/.npmrc:ro -w /app docker.io/library/node:24-trixie-slim ...` で行う（リポジトリの `.npmrc` に個人用 `prefix` があり、そのままだと npm が止まるため空ファイルで隠す）
- **本家 v2.0.0 で SQLite 廃止・PostgreSQL 専用** (e77dc529)。移行は JSON バックアップ経由（タスク28 段階3）
- v2.1.6 以降は起動時に暗号鍵を確かめる（`settings.secret_cipher_canary`）。`TUDUDI_SESSION_SECRET` を変えるとサーバーが起動しない。`TUDUDI_ENCRYPTION_KEY` を後から足すときも、`TUDUDI_SESSION_SECRET` は残す
- ノート一覧（`/notes`）は v2 の表（`NotesOverview`）に合わせ、すべてのノートを表示する（2026-12-13 決定）。独自の「プロジェクトに属さないノートだけ表示」は廃止。必要なら表の「プロジェクトなし」で絞る（`/notes?project=none`）
- 添付ファイル（プロジェクト/ノート）は v1.14.0 取り込みで**本家実装に移行済み**。独自実装は削除
  - 独自実装時代に本文へ貼ったリンク（`/api/uploads/notes/...`、`/api/uploads/projects/...`）は、エクスポート/インポートで移すと切れる（インポートは `note-files/`・`project-files/` にしか書かない）。直し方はタスク28 段階3 の進捗 (2026-12-15)
- 本家で作り直された画面（ノート、プロジェクト詳細/モーダル、通知設定）は「本家版＋独自機能を移植」の方針で維持する
- バックアップ（`backend/services/userDataTransfer.js`）は独自データ（`work_hours`, `unit_price`, `default_unit_price`, `matrix_*`, 添付 `title`）もエクスポート/インポートする（タスク25、変更箇所は `// yoshiaki21:` コメント）。v2.1.3 版にも同じ変更を入れ済み。本家マージ時は `// yoshiaki21:` の箇所が残っているか必ず確認する
- Matrix 暗号ストア（1.x: `db/matrix-store/<userId>`、v2: `MATRIX_STORE_DIR/<userId>`）はバックアップに含まれない。**インスタンスを移すときは、ストアをコピーせず、新しいデバイス ID でログインし直して空のストアから始め、リカバリーキーで Verify Now する**（2026-12-15、タスク28 段階3）
  - ストアをコピーする方法は失敗した。サーバーに登録されたデバイスの鍵とストアの鍵が一度でも食い違うと、送信はできても受信が `Can't find the room key` で復号できない。同じデバイス ID のまま空のストアにしても、すでに鍵があるデバイスには上げ直せない
  - 食い違いの確かめ方: `POST /_matrix/client/v3/keys/query` で bot のデバイスの `ed25519` を見て、起動ログの `device Ed25519 identity` と比べる
  - bot のトークンは MAS 管理で、無効になることがある（`Token is not active`）。取り直したら Save してから Start / Test Connection

## Matrix E2EE クロス署名（未対応の警告について）

Elementで表示される以下の警告（タスク27で解消済み、2026-11-24）：
- "Encrypted by a device not verified by its owner"
- "誰かが不明なセクションを使用しています"

### 調査結果 (2026-11-11)
- `matrix-bot-sdk` 本家: 最新 0.8.0 (2026-01) のまま。[PR #389](https://github.com/turt2live/matrix-bot-sdk/pull/389) は**未マージ (open)**
- ⚠️ 現在の `@matrix-org/matrix-sdk-crypto-nodejs` 0.4.0 には **CVE-2026-45056**（High, to-device 送信者なりすまし）が残る。修正は 0.6.0 以降だが、本家 SDK は `^0.4.0` 固定のため入手不可
- Element 版フォーク **`@vector-im/matrix-bot-sdk`** (repo: element-hq/matrix-bot-sdk) が 0.9.0-element.0 (2026-05) でクロス署名対応。最新 0.10.1-element.0 (2026-09)、crypto-nodejs `^0.6.6`
  - `client.crypto.confirmIdentityWithRecoveryKey(key)` / `isRecoveryAvailable()` / `createIdentity(key?)`
  - 使用中の API（`MatrixClient`, `SimpleFsStorageProvider`, `RustSdkCryptoStorageProvider(dir, StoreType)`, `getWhoAmI`, `sendToDevices`, `start/stop/on`, 内部 `client.crypto.engine.machine`）はすべて互換
- Element 版へ移行する場合の影響:
  1. **Node >= 24 必須**（SDK・crypto-nodejs とも）→ Dockerfile を `node:24-trixie-slim`、CI も更新。本家は node 22 なので本家取り込み時の Dockerfile コンフリクトが増える。bcrypt / sqlite3 は N-API なので問題ない見込み（要ビルド確認）
  2. 0.10.0 で HTTP クライアントが `request`→`undici`（`setRequestFn` は未使用なので影響なし）
  3. crypto ストアは 0.4→0.6 で前方マイグレーションされ**ダウングレード不可** → 切替前に `tududi_db/matrix-store` をバックアップ
  4. crypto-nodejs 0.6.2 で自動ルームキー転送が無効化。独自の `requestMissingRoomKey` は要動作確認
  5. `require('matrix-bot-sdk')` 3 箇所（matrixClient.js, matrixPoller.js, controller.js）を `@vector-im/matrix-bot-sdk` に置換

### 追加調査 (2026-11-12)
- PR #389 自体が `engines.node >=24` と crypto-nodejs `^0.5.1` を要求 → PR を自前で当てても Node 24 は必須で、CVE（修正は 0.6.0）も残る。本家 SDK は 0.8.0 以降 1 コミットのみでマージ見込みは低い → **Element 版を採用**
- Element 版の最新は 0.11.0-element.0 (2026-11-11, crypto-nodejs `^0.7.0`, undici)。crypto-nodejs 0.6.1+ は linux-x64/arm64 の musl バイナリもあり、v2（本家は node:22-alpine）で alpine に寄せる余地あり（未検証）
- Node 22 は 2027-04-30 でサポート終了、Node 24 は 2028-04 まで

### 移行状況（タスク26）
- 済: Dockerfile/CI を Node 24、`@vector-im/matrix-bot-sdk` 0.11.0-element.0 + crypto-nodejs 0.7.0 に置換。lint / tsc / backend 全通過 / frontend は本家と同じ 3 件のみ失敗。試験コンテナが Node 24 で起動
- 実機確認済み (2026-11-24): 本番の Matrix で送信（テストサマリー）、pill メンションの受信 → Inbox、暗号化ルームでの復号が正常
- crypto ストアはダウングレード不可。戻す可能性があるときは `db/matrix-store` を先にバックアップ
- Test Connection は入力欄ではなく DB に保存済みのトークンを使う。トークンを替えたら先に Save する（2026-11-24、Save し忘れで 401 `Token is not active` になった）

### クロス署名（タスク27）
- プロフィール → Matrix タブの「Device Verification (Cross-Signing)」でリカバリーキー（bot アカウントの Security Key）を保存。`users.matrix_recovery_key` に `secretCipher`（TUDUDI_SESSION_SECRET 由来の鍵）で暗号化して保存し、API は設定有無しか返さない
- クライアント起動後に自動で `confirmIdentityWithRecoveryKey()`（`backend/modules/matrix/crossSigning.js`）。失敗しても送受信は継続し、結果は画面に表示
- bot アカウントにリカバリー未設定なら画面から新規作成（`createIdentity()`、生成したキーは一度だけ表示）。既にリカバリーがあるアカウントでは作らない
- バックアップには暗号化されたまま入る。TUDUDI_SESSION_SECRET が違う環境では復号できないので再入力
- 実機確認済み (2026-11-24): リカバリーキーで検証済みになり、Element の未検証デバイス警告が消えた

## 参照先
- 新規タスク仕様: `docs/yoshiaki/tududi_tasks.md`
- 完了記録: `docs/yoshiaki/tududi_tasks_done.md`
