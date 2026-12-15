
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const readline = require("readline");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// ゲームに必要なファイルを読み込む
app.use(express.static(__dirname));

// ゲーム画面との接続
io.on("connection", (socket) => {
    console.log("ゲーム画面と接続しました！");
});

// サーバー起動
server.listen(3000, () => {
    console.log("ゲーム起動：http://localhost:3000");
    console.log("言葉を入力してください。");
});

// ターミナルから言葉を入力
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 入力された言葉をゲーム画面に送信
rl.on("line", (text) => {
    console.log("入力：" + text);
    io.emit("command", text.trim());
});
console.log("server.jsの最後まで実行されました！");