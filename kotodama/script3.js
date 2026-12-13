//kotodama/scipt3.js


const sceneImage =
    document.getElementById("sceneImage");

const message =
    document.getElementById("message");

const darkOverlay =
    document.getElementById("darkOverlay");

// 電気状態
let isLightOn = false;

// 初期状態は消灯
if (darkOverlay) {
    darkOverlay.style.display = "block";
}

// ==========================
// 地震の設定
// ==========================

// 揺れの大きさ（px）
const shakePower = 15;

// 揺れる時間（ミリ秒）
// 1000 = 1秒
const shakeDuration = 3000;

// 揺れる速さ（ミリ秒）
// 数字が小さいほど速く揺れる
const shakeSpeed = 50;

// 地震の実行状態
let isShaking = false;

// ==========================
// 地震処理
// ==========================

function startEarthquake() {

    // すでに揺れている場合は実行しない
    if (isShaking) {
        message.textContent = "すでに地震が発生している！";
        return;
    }

    isShaking = true;

    message.textContent = "地震が発生した！";

    // 一定間隔で画像を揺らす
    const shakeInterval = setInterval(() => {

        // 横方向の揺れ
        const x = (Math.random() * 2 - 1) * shakePower;

        // 縦方向の揺れ
        const y = (Math.random() * 2 - 1) * shakePower;

        // 画像を移動させる
        sceneImage.style.transform =
            `translate(${x}px, ${y}px)`;

    }, shakeSpeed);

    // 指定時間が経過したら地震終了
    setTimeout(() => {

        // 揺れを停止
        clearInterval(shakeInterval);

        // 画像を元の位置に戻す
        sceneImage.style.transform = "translate(0px, 0px)";

        isShaking = false;

        message.textContent = "地震がおさまった。";

    }, shakeDuration);
}

socket.on("command", (text) => {

    // 空白除去
    const command =
        text.replace(/\s/g, "");

    console.log("受信:", text);

    // ==================
    // 電気関連
    // ==================
    if (
        command.includes("電気") ||
        command.includes("照明") ||
        command.includes("明るく") ||
        command.includes("暗く")
    ) {

        // 点灯
        if (
            command.includes("つけ") ||
            command.includes("点け") ||
            command.includes("明るく")
        ) {

            if (!isLightOn) {

                isLightOn = true;

                if (darkOverlay) {
                    darkOverlay.style.display =
                        "none";
                }

                message.textContent =
                    "電気がついた！";

            } else {

                message.textContent =
                    "電気はすでについている。";
            }
        }

        // 消灯
        else if (
            command.includes("消し") ||
            command.includes("けし") ||
            command.includes("暗く")
        ) {

            if (isLightOn) {

                isLightOn = false;

                if (darkOverlay) {
                    darkOverlay.style.display =
                        "block";
                }

                message.textContent =
                    "電気が消えた。";

            } else {

                message.textContent =
                    "電気はすでに消えている。";
            }
        }

        else {

            message.textContent =
                "電気に関する言葉を認識したけど、動作が分からない。";
        }
    }

   // ==========================
// 地震関連
// ==========================
else if (
    command.includes("地震") ||
    command.includes("揺れて") ||
    command.includes("揺れろ") ||
    command.includes("揺らして")
) {

    // 地震を発生させる
    startEarthquake();

}

// ==========================
// 未対応
// ==========================
else {

    message.textContent =
        "「" + text + "」に対応する現象はありません。";
}
});