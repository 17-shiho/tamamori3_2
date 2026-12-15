// kotodama/doraemon.js

// ==========================================
// ドラえもん召喚イベント
// ==========================================

// 画像の保存場所
const DORAEMON_IMAGE =
    "img/dora.png";

const ANYWHERE_DOOR_IMAGE =
    "img/doko.png";

// クリア画面のURL
const CLEAR_PAGE = "/dora-clear.html";

// 召喚中かどうか
let isDoraemonSummoning = false;

    // ==========================================
// 効果音の設定
// ==========================================

// ドラえもん召喚音
const doraemonSound = new Audio(
    "sound/re.mp3"
);

// どこでもドア出現音
const doorSound = new Audio(
    "sound/re.mp3"
);

// 音量設定（0.0〜1.0）
doraemonSound.volume = 0.7;
doorSound.volume = 0.8;



// ==========================================
// ドラえもんを召喚する関数
// ==========================================

function summonDoraemon() {

    // すでに召喚中なら実行しない
    if (isDoraemonSummoning) {
        return;
    }

    isDoraemonSummoning = true;

    console.log("ドラえもん召喚開始！");

    // ドラえもん召喚効果音
doraemonSound.currentTime = 0;

doraemonSound.play().catch(error => {
    console.log("効果音を再生できませんでした:", error);
});



    // ======================================
    // ドラえもんの画像を生成
    // ======================================

    const doraemon = document.createElement("img");

    // 画像を指定
    doraemon.src = DORAEMON_IMAGE;

    // IDを設定
    doraemon.id = "doraemonImage";

    // 画像の配置
    doraemon.style.position = "fixed";

    // 画面左側に配置
    doraemon.style.left = "15%";

    // 画面下側に配置
    doraemon.style.bottom = "40%";

    // 画像サイズ
    doraemon.style.width = "250px";

    // 縦横比を維持
    doraemon.style.height = "auto";

    // 背景画像より前面に表示
    doraemon.style.zIndex = "9999";

    // 最初は透明
    doraemon.style.opacity = "0";

    // フェードイン
    doraemon.style.transition =
        "opacity 1s ease";

    // クリック操作を妨げない
    doraemon.style.pointerEvents = "none";

    // HTMLに画像を追加
    document.body.appendChild(doraemon);

    // 画像を表示
    requestAnimationFrame(() => {

        requestAnimationFrame(() => {
            doraemon.style.opacity = "1";
        });

    });


    // ======================================
    // 3秒後にどこでもドアを召喚
    // ======================================

    setTimeout(() => {

        summonAnywhereDoor();

    }, 3000);

}


// ==========================================
// どこでもドアを召喚する関数
// ==========================================

function summonAnywhereDoor() {

    console.log("どこでもドア召喚！");

    // どこでもドアの効果音
doorSound.currentTime = 0;

doorSound.play().catch(error => {
    console.log("効果音を再生できませんでした:", error);
});

    // 画像を生成
    const door = document.createElement("img");

    // 画像を指定
    door.src = ANYWHERE_DOOR_IMAGE;

    // IDを設定
    door.id = "anywhereDoorImage";

    // 画面上に重ねる
    door.style.position = "fixed";

    // 画面右側に配置
    door.style.right = "15%";

    // 画面下側に配置
    door.style.bottom = "35%";

    // 画像サイズ
    door.style.width = "300px";

    // 縦横比を維持
    door.style.height = "auto";

    // 最前面に表示
    door.style.zIndex = "10000";

    // 最初は透明
    door.style.opacity = "0";

    // フェードイン
    door.style.transition =
        "opacity 1s ease";

    // クリック操作を妨げない
    door.style.pointerEvents = "none";

    // HTMLに追加
    document.body.appendChild(door);

    // 表示
    requestAnimationFrame(() => {

        requestAnimationFrame(() => {
            door.style.opacity = "1";
        });

    });


    // ======================================
    // 3秒後にクリア画面へ移動
    // ======================================

    setTimeout(() => {

        console.log("ゲームクリア！");

        window.location.href = CLEAR_PAGE;

    }, 3000);

}