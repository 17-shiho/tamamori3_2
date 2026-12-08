// server3.js

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const readline = require("readline");

const app = express();
const server = http.createServer(app);

// Socket.IO
const io = new Server(server, {
    cors: {
        origin: [
            "http://127.0.0.1:5500",
            "http://localhost:5500"
        ],
        methods: ["GET", "POST"]
    }
});

// ゲームに必要なファイルを公開
app.use(express.static(__dirname));

// ==========================
// ゲーム画面接続
// ==========================
io.on("connection", (socket) => {

    console.log("ゲーム画面と接続しました！");

    // 音声認識画面から送信
    socket.on("voiceCommand", (text) => {

        console.log("音声入力：" + text);

        // 全クライアントへ送信
        io.emit("command", text);
    });

});

// ==========================
// サーバー起動
// ==========================
server.listen(3000, () => {

    console.log("ゲーム起動：http://localhost:3000");
    console.log("言葉を入力してください。");

});

// ==========================
// ターミナル入力
// ==========================
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// ターミナル入力をゲームへ送信
rl.on("line", (text) => {

    console.log("入力：" + text);

    io.emit("command", text.trim());

});