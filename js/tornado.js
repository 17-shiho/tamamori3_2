// =====================================
// 竜巻演出
// tornado.js
// =====================================

// 演出を表示する領域
const tornadoLayer =
    document.getElementById("effectLayer");

// メッセージ表示
const tornadoMessage =
    document.getElementById("message");


// =====================================
// 竜巻の設定
// =====================================

// ★ 竜巻画像のファイル名を指定
const tornadoImage =
    "img/tatu.png";

// 竜巻の横幅（px）
const tornadoWidth = 400;

// 竜巻の高さ（px）
const tornadoHeight = 600;

// 竜巻が移動する時間（秒）
const tornadoDuration = 6;

// 竜巻の移動方向
// "left" = 左から右
// "right" = 右から左
const tornadoDirection = "left";

// 竜巻の透明度
const tornadoOpacity = 0.95;

// 飛び散る瓦礫の数
const tornadoDebrisCount = 60;

// 瓦礫の大きさ（px）
const tornadoDebrisSize = 24;

// 実行状態
let isTornado = false;


// =====================================
// 瓦礫を生成
// =====================================

function createTornadoDebris(parent) {

    const debris = document.createElement("div");

    debris.className = "tornado-debris";

    // 瓦礫の大きさ
    const size =
        5 + Math.random() * tornadoDebrisSize;

    debris.style.width = size + "px";
    debris.style.height = size + "px";

    // 竜巻の周囲にランダム配置
    debris.style.left = Math.random() * 100 + "%";
    debris.style.top = Math.random() * 100 + "%";

    // 回転方向や位置をランダムにする
    debris.style.setProperty(
        "--debris-x",
        (Math.random() * 160 - 80) + "px"
    );

    debris.style.setProperty(
        "--debris-y",
        (Math.random() * 200 - 100) + "px"
    );

    // アニメーション時間
    debris.style.animationDuration =
        (1 + Math.random() * 2) + "s";

    parent.appendChild(debris);
}


// =====================================
// 竜巻発生処理
// =====================================

function startTornado() {

    // 演出領域が存在しない場合
    if (!tornadoLayer) {
        console.error("effectLayerが見つかりません");
        return;
    }

    // 重複実行防止
    if (isTornado) return;

    isTornado = true;

    tornadoMessage.textContent =
        "竜巻が発生した！";


    // =====================================
    // 竜巻全体のコンテナ
    // =====================================

    const tornadoContainer =
        document.createElement("div");

    tornadoContainer.className =
        "tornado-container";

    // サイズ
    tornadoContainer.style.width =
        tornadoWidth + "px";

    tornadoContainer.style.height =
        tornadoHeight + "px";

    // 移動時間
    tornadoContainer.style.animationDuration =
        tornadoDuration + "s";

    // 移動方向
    tornadoContainer.classList.add(
        tornadoDirection === "right"
            ? "tornado-from-right"
            : "tornado-from-left"
    );


    // =====================================
    // 竜巻画像
    // =====================================

    const tornado = document.createElement("img");

    tornado.src = tornadoImage;

    tornado.className = "tornado-image";

    tornado.style.opacity = tornadoOpacity;

    tornadoContainer.appendChild(tornado);


    // =====================================
    // 瓦礫を生成
    // =====================================

    for (let i = 0; i < tornadoDebrisCount; i++) {
        createTornadoDebris(tornadoContainer);
    }


    // 画面に追加
    tornadoLayer.appendChild(tornadoContainer);


    // =====================================
    // 演出終了
    // =====================================

    setTimeout(() => {

        tornadoContainer.remove();

        isTornado = false;

        tornadoMessage.textContent =
            "竜巻が通り過ぎた。";

    }, tornadoDuration * 1000);
}


// =====================================
// 音声コマンド
// =====================================

socket.on("command", (text) => {

    // 空白を削除
    const command = text.replace(/\s/g, "");

    if (
        command.includes("竜巻") ||
        command.includes("たつまき") ||
        command.includes("トルネード") ||
        command.includes("風よ") ||
        command.includes("旋風")
    ) {

        startTornado();
    }

});