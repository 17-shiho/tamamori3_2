// =====================================
// 地震・瓦礫落下演出
// dhizasuta-.js
// =====================================

// 背景画像
const earthquakeImage =
    document.getElementById("sceneImage");

// メッセージ表示
const earthquakeMessage =
    document.getElementById("message");

// 瓦礫を表示する領域
const debrisLayer =
    document.getElementById("effectLayer");


// =====================================
// 地震の設定
// =====================================

// 揺れの大きさ（px）
const shakePower = 15;

// 揺れる時間（ミリ秒）
const shakeDuration = 3000;

// 揺れる速さ（ミリ秒）
const shakeSpeed = 50;

// 地震の実行状態
let isShaking = false;


// =====================================
// 瓦礫の設定
// =====================================

// 落下する瓦礫の数
const debrisCount = 20;

// 瓦礫の最小サイズ（px）
const debrisMinSize = 8;

// 瓦礫の最大サイズ（px）
const debrisMaxSize = 25;

// 瓦礫の落下時間（秒）
const debrisFallTime = 1.5;

// 瓦礫の発生間隔（ミリ秒）
const debrisInterval = 150;


// =====================================
// 瓦礫を1個生成する
// =====================================

function createDebris() {

    // 演出領域がない場合は終了
    if (!debrisLayer) return;

    // 瓦礫の要素を作成
    const debris = document.createElement("div");

    // CSSクラスを設定
    debris.className = "falling-debris";

    // 瓦礫のサイズをランダムにする
    const size =
        debrisMinSize +
        Math.random() * (debrisMaxSize - debrisMinSize);

    debris.style.width = size + "px";
    debris.style.height = size + "px";

    // 横方向の出現位置をランダムにする
    debris.style.left = Math.random() * 95 + "%";

    // 落下時間を設定
    debris.style.animationDuration =
        debrisFallTime + "s";

    // 瓦礫の回転角度をランダムにする
    debris.style.setProperty(
        "--rotation",
        Math.random() * 720 + "deg"
    );

    // 演出領域に追加
    debrisLayer.appendChild(debris);

    // アニメーション終了後に削除
    debris.addEventListener("animationend", () => {
        debris.remove();
    });
}


// =====================================
// 瓦礫落下演出
// =====================================

function fallingDebris() {

    let count = 0;

    // 一定間隔で瓦礫を生成
    const interval = setInterval(() => {

        createDebris();

        count++;

        // 指定数に達したら終了
        if (count >= debrisCount) {
            clearInterval(interval);
        }

    }, debrisInterval);
}


// =====================================
// 地震処理
// =====================================

function startEarthquake() {

    // 必要な画像が存在しない場合
    if (!earthquakeImage) return;

    // 地震の重複実行を防ぐ
    if (isShaking) return;

    isShaking = true;

    earthquakeMessage.textContent =
        "地震が発生した！";

    // 瓦礫落下を開始
    fallingDebris();

    // 背景画像を揺らす
    const shakeInterval = setInterval(() => {

        // 横方向の揺れ
        const x =
            (Math.random() * 2 - 1) * shakePower;

        // 縦方向の揺れ
        const y =
            (Math.random() * 2 - 1) * shakePower;

        // 画像を移動
        earthquakeImage.style.transform =
            `translate(${x}px, ${y}px)`;

    }, shakeSpeed);

    // 地震終了
    setTimeout(() => {

        // 揺れを停止
        clearInterval(shakeInterval);

        // 画像を元の位置に戻す
        earthquakeImage.style.transform =
            "translate(0px, 0px)";

        isShaking = false;

        earthquakeMessage.textContent =
            "地震がおさまった。";

    }, shakeDuration);
}


// =====================================
// 音声コマンド判定
// =====================================

// speech.jsで作成されたsocketを利用
socket.on("command", (text) => {

    // 空白を削除
    const command = text.replace(/\s/g, "");

    // 地震関連の言葉を判定
    if (
        command.includes("地震") ||
        command.includes("揺れて") ||
        command.includes("揺れろ") ||
        command.includes("大地よ") ||
        command.includes("揺らして")
    ) {

        // 地震を発生
        startEarthquake();
    }

});