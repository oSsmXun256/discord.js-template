# discord.js-template

サーバーで `ping` と送ると `Pong!` と返信する、discord.js v14 の Bot テンプレートです。

## ローカルで試す

1. Node.js を用意し、`npm install` で依存パッケージを入れます。
2. [index.js](index.js) 末尾の `client.login('')` を `client.login(process.env.DISCORD_TOKEN)` に変更します。
3. 実行環境に `DISCORD_TOKEN` を設定し、`node index.js` で起動します。
4. Bot を招待したサーバーのテキストチャンネルで、小文字の `ping` だけを送信します。

## 返信の条件

判定は `messageCreate` で行います。DM、Bot、Webhook、システムメッセージは対象外です。
