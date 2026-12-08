
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const readline = require("readline");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(__dirname));

io.on("connection", (socket) => {
    console.log("ゲーム画面と接続しました！");
});

server.listen(3000, () => {
    console.log("ゲーム起動：http://localhost:3000");
    console.log("言葉を入力してください。");
});

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.on("line", (text) => {
    console.log("入力：" + text);
    io.emit("command", text.trim());
});
