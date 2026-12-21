# Convert tool

Node.js 24 と pnpm 12.26.0 を使用します。mise を使う場合は `mise install` で両方をインストールできます。

```sh
pnpm install --frozen-lockfile
pnpm dev
```

型チェックと本番ビルドは次のコマンドで実行します。

```sh
pnpm typecheck
pnpm build
pnpm start
```

## Cloudflare Pages

リポジトリのルートで Pages 用のビルドを生成し、Cloudflare の公式 CLI Wrangler を使ってアップロードします。初回のみログインとプロジェクト作成が必要です。

```sh
npx wrangler login --scopes account:read user:read pages:write
npx wrangler pages project create convert-multimedia --production-branch main
pnpm build:pages
npx wrangler pages deploy build/pages-build/publish --project-name convert-multimedia --branch main
```

デプロイ後、Wrangler が表示する `pages.dev` の URL の末尾に `/tools/convert-multimedia/` を付けて表示を確認します。次に Pages プロジェクトの **カスタムドメイン**で `yksnyh-lab.org` を追加すると、公開 URL は [yksnyh-lab.org/tools/convert-multimedia/](https://yksnyh-lab.org/tools/convert-multimedia/) になります。

ビルドはツールの全ページを事前レンダリングします。Pages の 1 ファイル 25 MiB 制限を超える FFmpeg の WebAssembly は、分割した静的ファイルから Pages Functions が配信時に復元します。対応ソース ZIP の URL は、GitHub リポジトリの固定コミットにある同じファイルへリダイレクトします。
