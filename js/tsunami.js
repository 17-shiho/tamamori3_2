// =====================================
// 津波・人物流出演出
// tsunami.js
// =====================================

// 演出を表示する領域
const tsunamiLayer =
    document.getElementById("effectLayer");

// メッセージ表示
const tsunamiMessage =
    document.getElementById("message");


// =====================================
// 津波の設定
// =====================================

// 津波が流れる方向
// "left" = 左から右
// "right" = 右から左
const tsunamiDirection = "left";

// 津波が横断する時間（秒）
const tsunamiDuration = 4;

// 津波の高さ（%）
const tsunamiHeight = 65;

// 津波の透明度（0～1）
const tsunamiOpacity = 0.9;

// 津波の実行状態
let isTsunami = false;


// =====================================
// 人物画像の設定
// =====================================

// ★ 人物画像をここに指定する
const tsunamiPersonImage =
    "img/images.jpg";

// 人物の大きさ（px）
const tsunamiPersonSize = 90;

// 人物が流される時間（秒）
const tsunamiPersonDuration = 3.5;

// 人物を表示するか
// true = 表示 / false = 非表示
const showTsunamiPerson = true;


// =====================================
// 津波を発生させる
// =====================================

function startTsunami() {

    // 演出領域が存在しない場合
    if (!tsunamiLayer) {
        console.error("effectLayerが見つかりません");
        return;
    }

    // 重複実行を防ぐ
    if (isTsunami) return;

    isTsunami = true;

    tsunamiMessage.textContent =
        "津波が押し寄せてきた！";


    // =====================================
    // 津波を生成
    // =====================================

    const wave = document.createElement("div");

    wave.className = "tsunami-wave";

    // 津波の高さ
    wave.style.height = tsunamiHeight + "%";

    // 津波の透明度
    wave.style.opacity = tsunamiOpacity;

    // 移動時間
    wave.style.animationDuration =
        tsunamiDuration + "s";

    // 津波の方向
    wave.classList.add(
        tsunamiDirection === "right"
            ? "tsunami-from-right"
            : "tsunami-from-left"
    );

    tsunamiLayer.appendChild(wave);


    // =====================================
    // 人物を生成
    // =====================================

    let person = null;

    if (showTsunamiPerson) {

        person = document.createElement("img");

        // ★ 画像の読み込み場所
        person.src = tsunamiPersonImage;

        person.className = "tsunami-person";

        // 人物の大きさ
        person.style.width =
            tsunamiPersonSize + "px";

        // 移動時間
        person.style.animationDuration =
            tsunamiPersonDuration + "s";

        // 流れる方向
        person.classList.add(
            tsunamiDirection === "right"
                ? "person-from-right"
                : "person-from-left"
        );

        tsunamiLayer.appendChild(person);
    }


    // =====================================
    // 演出終了
    // =====================================

    setTimeout(() => {

        // 津波を削除
        wave.remove();

        // 人物を削除
        if (person) {
            person.remove();
        }

        isTsunami = false;

        tsunamiMessage.textContent =
            "津波が通り過ぎた。";

    }, Math.max(
        tsunamiDuration,
        tsunamiPersonDuration
    ) * 1000);
}


// =====================================
// 音声コマンド
// =====================================

socket.on("command", (text) => {

    // 空白を除去
    const command = text.replace(/\s/g, "");

    // 津波関連の言葉
    if (
        command.includes("津波") ||
        command.includes("大波") ||
        command.includes("波よ") ||
        command.includes("波が来て")
    ) {

        startTsunami();
    }

});