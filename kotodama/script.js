
const socket = io();

const sceneImage = document.getElementById("sceneImage");
const message = document.getElementById("message");
const darkOverlay = document.getElementById("darkOverlay");

// 電気の初期状態
let isLightOn = false;

// 最初は電気OFF
darkOverlay.style.display = "block";

socket.on("command", (text) => {

    // 入力された言葉を確認しやすくする
    const command = text.replace(/\s/g, "");

    console.log("受信した言葉：", text);
    console.log("判定に使う言葉：", command);

    // 電気に関する言葉か確認
    if (
        command.includes("電気") ||
        command.includes("明るく") ||
        command.includes("暗く") ||
        command.includes("照明")
    ) {

        // 電気をつける
        if (
            command.includes("つけ") ||
            command.includes("点け") ||
            command.includes("明るく")
        ) {

            if (!isLightOn) {
                isLightOn = true;
                darkOverlay.style.display = "none";
                message.textContent = "電気がついた！";
            } else {
                message.textContent = "電気はすでについている。";
            }

        }

        // 電気を消す
        else if (
            command.includes("消し") ||
            command.includes("けし") ||
            command.includes("暗く")
        ) {

            if (isLightOn) {
                isLightOn = false;
                darkOverlay.style.display = "block";
                message.textContent = "電気が消えた。";
            } else {
                message.textContent = "電気はすでに消えている。";
            }

        }

        else {
            message.textContent = "電気に関する言葉を認識したけど、動作が分からない。";
        }

    }

    else {
        message.textContent = "「" + text + "」に対応する現象はありません。";
    }

});
