# tududi（README 日本語訳）

> 本家 [README.md](../../README.md)（v2.1.7 時点）の日本語訳です。リンク先の docs は英語のままです。
> このフォーク独自の機能（Matrix 連携・工数管理など）は含みません。使い方は [使い方.md](使い方.md) を参照してください。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="../../public/wide-logo-light.png">
    <source media="(prefers-color-scheme: light)" srcset="../../public/wide-logo-dark.png">
    <img src="../../public/wide-logo-light.png" alt="tududi" width="400">
  </picture>
</p>

<p align="center">
  <h2 align="center">生産性を、シンプルに</h2>
  <p align="center">わかりやすい階層構造と、賢い繰り返しタスクで、生活とプロジェクトを整理。<br>
  集中して、生産的に。データは自分の手元に。
  </p>
</p>

![ライトモードのスクリーンショット](../../screenshots/all-light.png)

ほかのスクリーンショットは[こちら](#スクリーンショット)。

---

## 💖 tududi を気に入っていただけましたか？

[コーヒーをおごる](https://coff.ee/chrisveleris) ☕、[スポンサーになる](https://github.com/sponsors/chrisvel)、[Patreon で支援する](https://www.patreon.com/ChrisVeleris) ことで、tududi を無料のまま開発し続ける手助けができます。手間のかからない管理付きの**ホスティング版サブスクリプション**を購入して支援することもできます。どの支援も、プロジェクトの維持と新機能の開発に役立ちます。

---

## 🚀 仕組み

このアプリでは、タスク・プロジェクト・エリア・ノート・タグを整理して管理できます。タスク、プロジェクト、エリア（プロジェクトをまとめるもの）、ノート、タグを作成できます。タスクはプロジェクトに関連付けられ、タスクとノートにはタグを付けて整理できます。プロジェクトはエリアに属することができ、複数のノートやタグを持てます。個々のタスクの管理でも、大きなプロジェクトでも、詳しいノートを残す場合でも、この構造によって作業を効率よく分類・追跡できます。

## 🧠 考え方

tududi の背景にある考え方は、次の記事をご覧ください。

- [Designing a Life Management System That Doesn't Fight Back](https://medium.com/@chrisveleris/designing-a-life-management-system-that-doesnt-fight-back-2fd58773e857)（逆らってこない生活管理システムの設計）
- [From Task to Table: How I Finally Got to the Korean Burger](https://medium.com/@chrisveleris/from-task-to-table-how-i-finally-got-to-the-korean-burger-01245a14d491)（タスクから食卓へ：ようやく韓国風バーガーにたどり着いた話）

## ✨ 機能

- **タスク管理**: タスクの作成・更新・削除。完了にしたり、さまざまな絞り込み（今日、近日中、いつか）で表示したりできます。名前、期限、作成日、優先度で並べ替えられます。
- **サブタスク**: 複雑なタスクを、進捗が追える小さなサブタスクに分けられます。行き来もスムーズです。
- **繰り返しタスク**: 親子関係を賢く扱う、充実した繰り返しタスクの仕組み:
    - **さまざまな繰り返しパターン**: 毎日、毎週、毎月、毎月の特定の曜日、毎月の末日
    - **完了日基準の繰り返し**: 期限日ではなく完了日を基準に繰り返すこともできます
    - **親子の賢いリンク**: 生成されたタスクは、元の繰り返しパターンとのつながりを保ちます
    - **親を直接編集**: 生成されたどのタスクからでも、繰り返し設定を直接編集できます
    - **柔軟なスケジュール**: 任意の間隔（2週間ごと、3か月ごとなど）を設定できます
    - **終了日の指定**: 繰り返しに終了日を付けることもできます
- **プロジェクトの共有と共同作業**: チームメンバーとプロジェクトを共有し、効率よく共同作業できます
- **家族や小さなチーム**: 家庭やチームのための1つのワークスペース。詳しくは [People, Members and Roles](../19-people-and-roles.md) に書いてあります:
    - **ロール**: 管理者・ユーザー・ゲスト。それぞれ、できることの一覧があります
    - **グループ**: プロジェクト・エリア・ゴールを、複数の人とまとめて共有できます
    - **メールアドレスの無いメンバー**: メールを持たない子どもなど、家族のメンバーを追加し、グループに入れ、タスクを割り当て、サインイン用のリンクを渡してサインインしてもらえます
    - **1つの「人」の一覧**: メンバーと連絡先を1つの一覧に。招待の権限があれば自分でメンバーを追加でき、連絡先を、割り当てたタスクを失わずにメンバーにできます
    - **だれにでも割り当て**: メンバーにも、配管業者のような連絡先にもタスクを任せられ、全員の1日を「Everyone」ボードで一度に見られます
- **クイックノート**: テキストのノートを作成・更新・削除したり、プロジェクトに割り当てたりできます。
- **タグ**: タスクやノートにタグを付けて、整理しやすくできます。
- **プロジェクトの追跡**: タスクをプロジェクトにまとめます。各プロジェクトは複数のタスクやノートを持てます。
- **エリアによる分類**: プロジェクトをエリアにまとめ、整理と集中に役立てます。
- **期限の追跡**: タスクに期限を設定し、期限の区分ごとに表示できます。
- **レスポンシブデザイン**: さまざまな端末からアクセスでき、デスクトップ・タブレット・スマートフォンで一貫した使い心地です。
- **インストールできる PWA**: Android、iOS、デスクトップのブラウザで tududi をホーム画面に追加し、ネイティブアプリのように使えます。オフラインでもキャッシュから読むことができ、書き込みはキューに入って、接続が戻ると自動で同期されます。
- **多言語対応**: 26 言語に完全対応しています。
- **公開 API とアクセストークン**: `/api-docs` の対話的な Swagger ドキュメントと、個人用 API キーで、tududi を自分のツールや自動化と連携できます。
- **OIDC/SSO 認証**: 企業でも使えるシングルサインオン:
    - 複数の OIDC プロバイダー（Google、Okta、Keycloak、Authentik、PocketID、Azure AD など）
    - ジャストインタイム（JIT）のユーザー作成
    - パスワードとの併用のためのアカウント連携
    - セルフホストに向いた、.env だけのシンプルな設定
    - メールのドメインに応じた管理者ロールの自動付与
- **CalDAV 同期**: 業界標準の CalDAV プロトコルで、タスクをスムーズに同期:
    - CalDAV サーバー（Nextcloud、Baikal など）との双方向同期
    - 人気のクライアント（tasks.org、Apple リマインダー、Thunderbird、Evolution）からタスクにアクセス
    - RRULE による繰り返しタスクに完全対応
    - 競合の検出と解決
    - バックグラウンドでの自動同期
    - CalDAV クライアント向けの HTTP Basic 認証

## 🗺️ ロードマップ

予定している機能と進み具合は [GitHub Project](https://github.com/users/chrisvel/projects/2) をご覧ください。

## 🛠️ はじめに

充実したドキュメントで、すぐに使い始められます。

### クイックスタート

tududi はデータを PostgreSQL に保存します。リポジトリの `docker-compose.yml` は、tududi と `postgres:16-alpine` のデータベースを一緒に動かすので、これが一番手早い方法です。設定は `.env` ファイルから読み込みます。

```bash
cp .env.example .env
# DB_PASSWORD、TUDUDI_USER_EMAIL、TUDUDI_USER_PASSWORD、TUDUDI_SESSION_SECRET を設定してから:
docker compose up -d
```

[http://localhost:3002](http://localhost:3002) を開き、設定した資格情報でログインします。データベースは空の状態で始まり、tududi が最初の起動時にスキーマを作ります。

利用者が別のアドレス（例: `http://zima.local:3002` や `https://tududi.example.com`）で tududi にアクセスする場合は、`BASE_URL=<そのアドレス>` を設定してください。メール内のリンク（アカウントの確認、パスワードの再設定）が `localhost` ではなくそのアドレスを指すようになります。

### docker run で使う

すでに PostgreSQL サーバー（14 以降）があるなら、`DATABASE_URL` で tududi にそれを指定します。

```bash
docker run \
  -e DATABASE_URL=postgres://tududi:secret@your-db-host:5432/tududi \
  -e TUDUDI_USER_EMAIL=admin@example.com \
  -e TUDUDI_USER_PASSWORD=your-secure-password \
  -e TUDUDI_SESSION_SECRET=$(openssl rand -hex 64) \
  -v ~/tududi_uploads:/app/uploads \
  -v ~/tududi_backups:/app/backups \
  -p 3002:3002 \
  -d chrisvel/tududi:latest
```

`DATABASE_URL`（または個別の `DB_HOST`、`DB_NAME`、`DB_USER`、`DB_PASSWORD`）が無いと、tududi は起動しません。

### リバースプロキシの設定

リバースプロキシ（Caddy、Nginx、Traefik など）の後ろで動かすときは、`TUDUDI_TRUST_PROXY` を設定して、Express が `X-Forwarded-For` ヘッダーからクライアントの IP を正しく読めるようにします。設定しないと、`express-rate-limit` が検証エラーをログに出します。

```bash
docker run \
  -e TUDUDI_TRUST_PROXY=true \
  -e TUDUDI_ALLOWED_ORIGINS=https://your-domain.com \
  ...
```

| 値 | 意味 |
|-------|---------|
| `true` | すべてのプロキシを信頼する（プロキシが1つなら一番簡単） |
| `1` | 最初の1段だけを信頼する |
| `loopback` | ループバックアドレス（127.0.0.1/::1）を信頼する |
| `172.16.0.0/12` | 特定のサブネットを信頼する |

### OIDC/SSO 認証

tududi は OpenID Connect（OIDC）によるシングルサインオンに対応しており、外部の ID プロバイダーで認証できます。

**簡単な設定（プロバイダー1つ）:**

```bash
docker run \
  -e OIDC_ENABLED=true \
  -e OIDC_PROVIDER_NAME=Google \
  -e OIDC_PROVIDER_SLUG=google \
  -e OIDC_ISSUER_URL=https://accounts.google.com \
  -e OIDC_CLIENT_ID=your-client-id.apps.googleusercontent.com \
  -e OIDC_CLIENT_SECRET=your-client-secret \
  -e OIDC_SCOPE="openid profile email" \
  -e OIDC_AUTO_PROVISION=true \
  -e BASE_URL=https://your-domain.com \
  ...
```

**複数のプロバイダー:**

```bash
# プロバイダー1: Google
-e OIDC_PROVIDER_1_NAME=Google \
-e OIDC_PROVIDER_1_SLUG=google \
-e OIDC_PROVIDER_1_ISSUER=https://accounts.google.com \
-e OIDC_PROVIDER_1_CLIENT_ID=xxx \
-e OIDC_PROVIDER_1_CLIENT_SECRET=xxx \

# プロバイダー2: 会社の SSO
-e OIDC_PROVIDER_2_NAME="Company SSO" \
-e OIDC_PROVIDER_2_SLUG=okta \
-e OIDC_PROVIDER_2_ISSUER=https://company.okta.com \
-e OIDC_PROVIDER_2_CLIENT_ID=yyy \
-e OIDC_PROVIDER_2_CLIENT_SECRET=yyy \
-e OIDC_PROVIDER_2_ADMIN_EMAIL_DOMAINS=company.com \
```

**対応プロバイダー:** Google、Okta、Keycloak、Authentik、PocketID、Azure AD、そのほか OIDC に準拠したすべてのプロバイダー

**主な機能:**
- 初回ログイン時のユーザー自動作成
- 既存ユーザーとのアカウント連携
- メールのドメインに応じた管理者ロールの付与
- 併用認証（メール/パスワード ＋ SSO）

**ドキュメント:** 詳しい設定手順とプロバイダーごとの設定は [docs/10-oidc-sso.md](../10-oidc-sso.md) を参照してください。

### CalDAV 同期

tududi は業界標準の CalDAV プロトコルに対応しており、人気の CalDAV クライアントやサーバーとタスクをスムーズに同期できます。初期状態で有効です。

**簡単な設定:**

```bash
docker run \
  -e ENCRYPTION_KEY=$(openssl rand -hex 32) \
  ...
```

**対応クライアント:**
- **tasks.org**（Android/iOS）- 繰り返しタスクを含む、完全なタスク管理
- **Apple リマインダー**（iOS/macOS）- iOS/macOS 標準アプリとの連携
- **Thunderbird**（デスクトップ）- 高度なタスク機能
- **Evolution**（Linux）- CalDAV に完全対応

**外部サーバーとの同期:**

tududi を Nextcloud、Baikal などの外部 CalDAV サーバーや、CalDAV 互換のサービスにつないで、双方向に同期できます。

**主な機能:**
- 双方向同期（ローカル ↔ リモート）
- RRULE による繰り返しタスクに完全対応
- 競合の検出と解決
- バックグラウンドでの自動同期
- HTTP Basic 認証
- パスワードの暗号化保存（AES-256-GCM）

**ドキュメント:** クライアントの設定手順、サーバーの設定、トラブルシューティングは [docs/11-caldav-sync.md](../11-caldav-sync.md) を参照してください。

### データベース

tududi は PostgreSQL でのみ動きます。`DATABASE_URL`（例: `postgres://tududi:secret@db:5432/tududi`）を設定してください。データベースは空でも構わず、スキーマは最初の起動時に作られます。接続オプション、TLS、チューニング、バックアップは [docs/16-postgresql.md](../16-postgresql.md) に、`docker-compose.yml` にある任意の夜間 `pg_dump` サービスは [docs/backups.md](../backups.md) に書いてあります。

### アップグレード

未適用のマイグレーションは起動のたびに実行され、失敗するとコンテナは起動しません。イメージのタグを上げる前に、データベースのバックアップ（`pg_dump`、[docs/backups.md](../backups.md) 参照）を取ってください。

#### SQLite から 2.0 へのアップグレード

2.0 は SQLite に対応しなくなりました。1.x で `/app/db` の SQLite ファイルを使っていた場合は、まず 1.x でデータをエクスポートし、PostgreSQL で動く 2.0 にインポートします。手順は [docs/30-moving-to-postgres.md](../30-moving-to-postgres.md) にあります。安全のため、古い SQLite ファイルがボリュームに残っていてデータが入っている間は、2.0 は起動しません。データのインポートが終わったら `TUDUDI_ALLOW_DIALECT_SWITCH=true` を設定してください。

#### PostgreSQL のまま 2.0 へのアップグレード

まず最後の 1.x リリースに上げて一度起動し、1.x のマイグレーションをすべて実行させてください。古いデータベースのままだと、2.0 は「last used by an older tududi 1.x release」というメッセージを出して止まります。

### 📚 ドキュメント

詳しい設定手順、設定項目、入門ガイドは次をご覧ください。

**[docs.tududi.com](https://docs.tududi.com)**

- **[インストールガイド](https://docs.tududi.com/getting-started/installation)** - Docker、開発環境の準備、デプロイ
- **[設定](https://docs.tududi.com/getting-started/configuration)** - 環境変数と高度な設定
- **[はじめの一歩](https://docs.tududi.com/getting-started/first-steps)** - 基本を学んで使いこなす
- **[プロジェクトの共有](https://docs.tududi.com/features/project-sharing)** - チームで共同作業する
- **[People, Members and Roles](../19-people-and-roles.md)** - 家族やチーム向け: ロール、グループ、メールの無いメンバー、タスクの割り当て

## 🚧 開発

コントリビュートしたい、またはソースから tududi を動かしたい方は、充実した開発ガイドをご覧ください。

**[開発環境の準備ガイド](https://docs.tududi.com/#-development-setup)**

概要:

```bash
# クローンしてインストール
git clone https://github.com/chrisvel/tududi.git
cd tududi
npm install

# ローカルの PostgreSQL を起動し、backend/.env でそれを指定する
docker compose -f docker-compose.dev.yml up -d db
# DATABASE_URL=postgres://tududi:tududi@localhost:5432/tududi_dev

# 開発サーバーを起動
npm run backend:dev   # ターミナル1 - バックエンド（:3001）
npm run frontend:dev  # ターミナル2 - フロントエンド（:8080）
```

データベースの管理、テスト、詳しい開発手順は [docs.tududi.com](https://docs.tududi.com) を参照してください。

## 🔌 API

tududi には、外部ツールとの連携や自動化のための充実した REST API があります。

**ベース URL:** `http://localhost:8080/api/v1`

**主な機能:**
- タスク、プロジェクト、ノート、エリアの完全な CRUD 操作
- 安全にアクセスするための個人用 API キー
- `/api-docs` の Swagger ドキュメント（認証が必要）
- 繰り返しタスク、サブタスク、タグ管理に対応
- タスクの指標と生産性の分析をリアルタイムで取得

**認証:** セッション Cookie か Bearer トークンで認証します。プログラムからアクセスするための個人用 API キーは、Web 画面から作成します。

**簡単な例:**
```bash
# すべてのタスクを取得
curl -H "Authorization: Bearer YOUR_API_KEY" \
     http://localhost:3002/api/v1/tasks

# 新しいタスクを作成
curl -X POST \
     -H "Authorization: Bearer YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"name":"Complete API documentation","priority":"medium"}' \
     http://localhost:3002/api/v1/task
```

API の完全なドキュメントは、認証後に `/api-docs` を開くか、[`backend/config/swagger.js`](../../backend/config/swagger.js) の Swagger スキーマ定義を参照してください。

## 🤝 コントリビュート

tududi へのコントリビュートを歓迎します。バグ修正、新機能、ドキュメントの改善、翻訳など、どんな手助けもありがたいです。

**始める前に:**

- 作業の重複を避けるため、[既存の Issue](https://github.com/chrisvel/tududi/issues) と [Discussions](https://github.com/chrisvel/tududi/discussions) を確認してください
- バグは、バグ報告のテンプレートで [Issue を作成](https://github.com/chrisvel/tududi/issues/new/choose) してください
- 機能の要望は、[Discussion](https://github.com/chrisvel/tududi/discussions/categories/feature-requests) を始めてください

**コントリビュートの流れ:**

1. リポジトリをフォークする
2. 機能ブランチを作る（`git checkout -b feature/amazing-feature`）
3. [コードの基準](../../.github/CONTRIBUTING.md#code-standards) に沿って変更する
4. lint とテストを実行する: `npm run pre-push`
5. わかりやすいメッセージでコミットする
6. フォークに push して、プルリクエストを作る

**[コントリビュートガイド](../../.github/CONTRIBUTING.md) には次の内容があります:**

- 開発環境の準備と作業の流れ
- コードの基準とベストプラクティス
- テストの要件
- データベースのマイグレーション
- 翻訳のガイドライン
- プルリクエストのチェックリスト

## 📜 ライセンス

このプロジェクトは [MIT ライセンス](../../LICENSE) で公開されています。

## 📬 連絡先

質問やコメントは、[Issue を作成](https://github.com/chrisvel/tududi/issues) するか、開発者に直接連絡してください。

tududi のコミュニティに参加しましょう:

[![Discord](https://img.shields.io/badge/Discord-Join%20Server-7289da?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/fkbeJ9CmcH)
[![Reddit](https://img.shields.io/reddit/subreddit-subscribers/tududi?color=ff4500&label=Reddit&logo=reddit&logoColor=white&style=for-the-badge)](https://www.reddit.com/r/tududi/)

## 🌟 作者のほかのプロジェクトもどうぞ

- **[Reconya](https://reconya.com)** - ネットワークの偵察と資産発見のツール
- **[BreachHarbor](https://breachharbor.com)** - デジタル資産を守るサイバーセキュリティスイート
- **[Hevetra](https://hevetra.com)** - 子どもの健康の節目をデジタルで記録

# スクリーンショット

![ライトモードのスクリーンショット](../../screenshots/all-light.png)

![ダークモードのスクリーンショット](../../screenshots/all-dark.png)

---

README の作成: [Chris Veleris](https://github.com/chrisvel)（`tududi`）
