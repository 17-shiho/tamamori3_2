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
// 未対応コマンドの判定
// ==========================
else if (

    // ==================
    // 地震関連
    // ==================
    !command.includes("地震") &&
    !command.includes("揺れて") &&
    !command.includes("揺れろ") &&
    !command.includes("揺らして") &&

    // ==================
    // 津波関連
    // ==================
    !command.includes("津波") &&
    !command.includes("大波") &&
    !command.includes("波が来て") &&

    // ==================
    // 竜巻関連
    // ==================
    !command.includes("竜巻") &&
    !command.includes("たつまき") &&
    !command.includes("トルネード") &&
    !command.includes("旋風") &&

    // ==================
    // 隕石関連
    // ==================
    !command.includes("隕石") &&
    !command.includes("いんせき") &&
    !command.includes("メテオ")

) {

    // どのコマンドにも対応しない場合
    message.textContent =
        "「" + text + "」に対応する現象はありません。";

}
});
