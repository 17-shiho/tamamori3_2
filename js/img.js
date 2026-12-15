const blackLayer =
    document.getElementById("blackLayer");

// 真っ暗
function roomDark() {

    blackLayer.style.opacity = "0.8";
}

// 明るい
function roomLight() {

    blackLayer.style.opacity = "0";
}