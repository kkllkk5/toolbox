# My Toolbox

日常で使う小さな Web ツールを追加しながら、アプリケーション設計を学ぶための個人プロジェクト。現在は開発環境と テストツールの雛形を用意している。トップページから雛形を開ける。

設計と機能の追加手順は [アーキテクチャ設計書](docs/architecture.md) を参照。

## セットアップ

1. リポジトリのルートで `nvm install` と `nvm use` を実行する。ほかのバージョン管理ツールを使う場合も、`.nvmrc` に記載された Node.js 24 LTS のバージョンを選ぶ。
2. `corepack enable pnpm` を実行する。Corepack が利用できない場合は、`npm install --global pnpm@10.28.2` で `package.json` の `packageManager` と同じ pnpm を入れる。
3. `pnpm install --frozen-lockfile` で依存関係をインストールする。
4. `pnpm dev` を実行し、[http://localhost:3000](http://localhost:3000) を開く。

## コマンド

| コマンド            | 用途                                                                |
| ------------------- | ------------------------------------------------------------------- |
| `pnpm dev`          | 開発サーバーを起動                                                  |
| `pnpm lint`         | ESLint で Next.js と TypeScript のルールを確認                      |
| `pnpm typecheck`    | Next.js のルート型を生成し、TypeScript の strict モードで型チェック |
| `pnpm format`       | Prettier で整形                                                     |
| `pnpm format:check` | ファイルを書き換えずに書式を確認                                    |
| `pnpm test`         | Vitest で単体テストを実行                                           |
| `pnpm build`        | 本番用ビルドを生成                                                  |
| `pnpm start`        | 生成済みの本番用ビルドで起動                                        |
| `pnpm test:e2e`     | Playwright で Chromium でトップページと雛形への遷移を確認           |

E2E を初めて実行する前に `pnpm exec playwright install chromium` を実行する。Linux でシステム依存ライブラリも必要な場合は `pnpm exec playwright install --with-deps chromium` を使う。E2E は生成済みのビルドを使うので、先に `pnpm build` を実行する。テスト中は Playwright が `127.0.0.1:3100` で本番サーバーを起動する。

## 環境変数

現時点で必須の環境変数はない。追加する場合は、変数名と公開可能な記入例を `.env.example` に記載する。ローカルでは `.env.example` を `.env.local` にコピーし、実際の値を設定する。テスト専用の値は必要に応じて `.env.test.local` に設定する。

`NEXT_PUBLIC_` が付く値はブラウザー向けのコードに含まれるため、公開できる値だけに使う。秘密値は Git に登録せず、Vercel ではプロジェクトの環境変数設定に登録する。

## CI とデプロイ

GitHub Actions は push と pull request で起動し、ロックファイルを使って依存関係を入れ、Lint、型チェック、書式チェック、単体テスト、本番ビルド、E2E を順に実行する。

Vercel に接続する際は Next.js プリセットと Node.js 24.x を使用する。Vercel ではプラットフォームが Node.js のマイナー・パッチ版を管理する。ローカルと GitHub Actions は `.nvmrc` のパッチ版を使う。
