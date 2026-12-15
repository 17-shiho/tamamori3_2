
// server2.js

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const readline = require("readline");

const path = require("path");

const app = express();
const server = http.createServer(app);


// Socket.IOの設定

// ★ここを変更
 main
const io = new Server(server, {
    cors: {
        origin: [
            "http://127.0.0.1:5500",
            "http://localhost:5500"
        ],
        methods: ["GET", "POST"]
    }
});


// ゲームに必要なファイルを読み込む
app.use(express.static(path.join(__dirname, "..")));

// ゲーム画面との接続

app.use(express.static(__dirname));
 main
io.on("connection", (socket) => {

    console.log("ゲーム画面と接続しました！");

    // 音声認識から受信
    socket.on("voiceCommand", (text) => {

        console.log("音声入力：" + text);

suganuma
        // ゲーム画面へ送信
 main
        io.emit("command", text);
    });
});

//サーバの移動
server.listen(3000, () => {

    console.log("ゲーム起動：http://localhost:3000");
    console.log("言葉を入力してください。");
});


// ターミナルから言葉を入力

// コンソール入力

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


// 入力された言葉をゲーム画面に送信

// コンソールからも操作可能

rl.on("line", (text) => {

    console.log("入力：" + text);

    io.emit("command", text.trim());

});
console.log("server.jsの最後まで実行されました！");

