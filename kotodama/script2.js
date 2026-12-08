//kotodama/script2.js
const socket = io();

const sceneImage = document.getElementById("sceneImage");
const message = document.getElementById("message");

socket.on("command", (text) => {

    if (text === "電気をつけて") {
        sceneImage.src = "images/classroom_light_on.jpg";
        message.textContent = "電気がついた！";
    }

    else if (text === "電気を消して") {
        sceneImage.src = "images/classroom.jpg";
        message.textContent = "電気が消えた。";
    }

    else {
        message.textContent = "「" + text + "」に対応する現象はありません。";
    }

});
