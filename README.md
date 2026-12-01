# 小さなアプリ室

GitHub Pagesで公開できる、Androidアプリの配布サイトです。ビルドやインストールは不要です。

## アプリを追加・編集する

`apps.js` の `apps` 配列に既存の項目をコピーし、`name`（名前）、`english`、`description`（説明）、`category`、`version`、`icon`、`color`、`url` を編集してください。`url` には GitHub Releases のAPKへの直接リンクを指定します。色には `lavender`、`yellow`、`mint`、`peach`、`blue` が使えます。`app-debug.apk` と `default.apk` のアプリ名と機能は確認できていないため、必要に応じて編集してください。

## GitHub Pagesで公開する

1. このリポジトリの **Settings → Pages** を開きます。
2. **Build and deployment → Source** で **Deploy from a branch** を選びます。
3. **Branch** で `main`、フォルダーで `/ (root)` を選び、**Save** を押します。
4. デプロイが完了すると、Pages設定画面に公開URLが表示されます。

公開先の例: `https://kodomonorio-ui.github.io/my-apps/`（実際のURLはGitHubの設定画面で確認してください）。
