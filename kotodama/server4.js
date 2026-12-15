// kotodama/server4.js

// ========================================
// 必要なモジュールを読み込む
// ========================================

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const readline = require("readline");
const path = require("path");

// ========================================
// Expressサーバーの作成
// ========================================

const app = express();
const server = http.createServer(app);

// ========================================
// Socket.IOの設定
// ========================================

const io = new Server(server, {

  cors: {
    // Live Serverなどからの接続を許可
    origin: [
      "http://127.0.0.1:5500",
      "http://localhost:5500",
      "http://localhost:3000",
      "http://127.0.0.1:3000"
    ],

    methods: ["GET", "POST"]
  }

});

// ========================================
// HTML・CSS・JS・画像の公開
// ========================================

// kotodamaフォルダの外側を公開
app.use(express.static(path.join(__dirname, "..")));

// kotodamaフォルダの内側を公開
app.use(express.static(__dirname));

// ========================================
// Socket.IO接続処理
// ========================================

io.on("connection", (socket) => {

  console.log("ゲーム画面と接続しました！");
  console.log("接続ID：" + socket.id);

  // ======================================
  // 音声認識からコマンドを受信
  // ======================================

  socket.on("voiceCommand", (text) => {

    // 文字列以外は処理しない
    if (typeof text !== "string") return;

    const command = text.trim();

    // 空文字は送信しない
    if (command === "") return;

    console.log("音声入力：" + command);

    // 接続中の全画面にコマンドを送信
    io.emit("command", command);

  });

  // ======================================
  // 接続が切れた場合
  // ======================================

  socket.on("disconnect", () => {

    console.log("接続が切断されました：" + socket.id);

  });

});

// ========================================
// サーバー起動
// ========================================

const PORT = 3000;

server.listen(PORT, () => {

  console.log("================================");
  console.log("言霊サーバー起動！");
  console.log("ゲーム起動：http://localhost:3000");
  console.log("ポート：" + PORT);
  console.log("ターミナルから言葉を入力できます");
  console.log("================================");

});

// ========================================
// ターミナル入力の設定
// ========================================

const rl = readline.createInterface({

  input: process.stdin,
  output: process.stdout

});

// ========================================
// ターミナルからゲームへコマンド送信
// ========================================

rl.on("line", (text) => {

  const command = text.trim();

  // 空文字は送信しない
  if (command === "") return;

  console.log("ターミナル入力：" + command);

  // 全クライアントに送信
  io.emit("command", command);

});