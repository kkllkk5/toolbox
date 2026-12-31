<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## My Toolbox の開発ルール

- 設計の前提と機能追加の手順は [docs/architecture.md](docs/architecture.md) を参照する。機能追加の際は既存のモジュール境界を確認し、必要なファイルとディレクトリだけを作る。
- ルートと API の受付は `src/app` に置く。機能固有の UI と処理は `src/modules` に置き、Next.js への依存は Next.js が必要な箇所に絞る。
- モジュールをまたぐ import には `@/modules` の公開入口を使う。内部実装を直接参照せず、循環依存を作らない。モジュールが管理するデータは、そのモジュールの公開操作を通じて更新する。
- 汎用 UI と共通処理は機能モジュールに依存させない。ドメイン固有の処理は対応するモジュールで管理する。
- 外部入力は受付時に実行時検証する。秘密情報を扱う処理とその公開入口はサーバー専用にし、秘密値をコミットしない。
- 新規作成・更新するコードコメントとドキュメントコメントは日本語で書く。処理の意図や実装上の制約を補足する。業務ルールや単位換算に使う定数は、名前に加え、値の単位や意味を必要に応じてコメントで補足する。
- API を追加・変更する際は、入力項目と型、必須項目、値の制約、成功・エラー時の出力を仕様書に記載する。Route Handler のコメントには役割と仕様書の参照先を書き、API の変更と同時に仕様書を更新する。
- TypeScript の strict 設定、既存の ESLint と Prettier の規約に従う。根拠のある変更に必要な依存と抽象化だけを導入する。
- ビジネスルールは UI やフレームワークから独立してテストし、正常系・異常系・境界値を考慮する。主要な画面遷移は E2E で確認する。完了前に Lint、型チェック、書式チェック、単体テスト、本番ビルド、関連する E2E を実行する。
- モジュール境界やデータ所有権、永続化などの重要な設計変更は、選択肢と利点・欠点を示して合意を取る。合意した判断は設計書へ反映する。
- 完了報告には変更内容、設計判断と理由、検証結果、未確認事項を記載する。
