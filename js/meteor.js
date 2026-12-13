// =====================================
// 隕石落下演出
// meteor.js
// =====================================


// =====================================
// HTML要素の取得
// =====================================

// 隕石を表示する領域
const meteorLayer =
    document.getElementById("effectLayer");

// メッセージ表示
const meteorMessage =
    document.getElementById("message");


// =====================================
// 隕石の設定
// =====================================

// ★ 隕石画像
const meteorImage = "img/inseki.png";

// 隕石の横幅（px）
const meteorWidth = 200;

// 隕石の落下時間（秒）
const meteorDuration = 2.5;

// 落下開始位置（%）
// 右上から出現
const meteorStartX = 80;

// 着弾位置（%）
// 左下へ移動
const meteorEndX = 40;

// 開始時の大きさ
const meteorStartScale = 0.3;

// 着弾時の大きさ
const meteorEndScale = 3.0;

// 着弾時のフラッシュ時間
const meteorFlashDuration = 400;

// =====================================
// 隕石の実行状態
// =====================================

// false = 隕石が発生していない
// true  = 隕石が落下中
let isMeteor = false;

// =====================================
// 隕石落下処理
// =====================================

function startMeteor() {

    // 演出領域が存在しない場合
    if (!meteorLayer) {
        console.error("effectLayerが見つかりません");
        return;
    }

    // 重複実行を防止
    if (isMeteor) {
        return;
    }

    isMeteor = true;

    meteorMessage.textContent =
        "隕石が落ちてくる！";


    // =====================================
    // 隕石画像を生成
    // =====================================

    const meteor = document.createElement("img");

    // 隕石画像
    meteor.src = meteorImage;

    // CSSクラス
    meteor.className = "meteor-object";

    // 隕石の大きさ
    meteor.style.width = meteorWidth + "px";

    // 初期位置
    meteor.style.position = "absolute";
    meteor.style.left = meteorStartX + "%";
    meteor.style.top = "-50%";

    // アニメーションの設定
  // =====================================
// 隕石の移動アニメーション
// =====================================

// 落下するほど速度が上がる
meteor.style.transition =
    `left ${meteorDuration}s ease-in,
     top ${meteorDuration}s ease-in,
     transform ${meteorDuration}s ease-in`;

  // 開始時のサイズ
// 回転させず、画像の向きを固定する
meteor.style.transform =
    `translateX(-50%) scale(${meteorStartScale})`;


    // 最前面に表示
    meteor.style.zIndex = "20";

    // マウス操作を邪魔しない
    meteor.style.pointerEvents = "none";

    // 演出領域に追加
    meteorLayer.appendChild(meteor);


    // =====================================
    // 隕石を落下させる
    // =====================================

    // 描画が完了してから移動開始
    requestAnimationFrame(() => {

        requestAnimationFrame(() => {

            // 着弾位置
            meteor.style.left =
                meteorEndX + "%";

            // 画面下部へ落下
            meteor.style.top = "75%";

            // =====================================
// 隕石を徐々に巨大化させる
// =====================================

// 回転せずに拡大する
meteor.style.transform =
    `translateX(-50%) scale(${meteorEndScale})`;

        });

    });


   // =====================================
// 着弾処理
// =====================================

setTimeout(() => {

    // 衝突メッセージ
    meteorMessage.textContent =
        "隕石が衝突した！";

    // 画面を白く光らせる
    meteorFlash();

    // 隕石画像を削除
    meteor.remove();


    // =====================================
    // 終了画面への移動
    // =====================================

    // 衝突してから画面を切り替えるまでの時間
    // 1000 = 1秒
    const endScreenDelay = 1500;

    setTimeout(() => {

        // ゲームオーバー画面に移動
        window.location.href = "meteor-end.html";

    }, endScreenDelay);

}, meteorDuration * 1000);
}


// =====================================
// 着弾時のフラッシュ演出
// =====================================

function meteorFlash() {

    // 白いフラッシュを生成
    const flash = document.createElement("div");

    flash.style.position = "absolute";

    flash.style.top = "0";
    flash.style.left = "0";

    flash.style.width = "100%";
    flash.style.height = "100%";

    flash.style.backgroundColor = "white";

    flash.style.opacity = "1";

    flash.style.zIndex = "30";

    flash.style.pointerEvents = "none";

    // フラッシュを表示
    meteorLayer.appendChild(flash);

    // 徐々に透明にする
    flash.style.transition =
        `opacity ${meteorFlashDuration}ms ease-out`;

    requestAnimationFrame(() => {
        flash.style.opacity = "0";
    });

    // 指定時間後に削除
    setTimeout(() => {
        flash.remove();
    }, meteorFlashDuration);

}


// =====================================
// 音声コマンド判定
// =====================================

// speech.jsで作成されたsocketを使用
socket.on("command", (text) => {

    // 空白を除去
    const command =
        text.replace(/\s/g, "");

    // 隕石関連の言葉を判定
    if (
        command.includes("隕石") ||
        command.includes("いんせき") ||
        command.includes("メテオ") ||
        command.includes("隕石を落として")
    ) {

        // 隕石を発生させる
        startMeteor();

    }

});