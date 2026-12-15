//js/speech.js

const socket = io("http://localhost:3000");

// =======================================
// Web Speech API取得
// ブラウザの音声認識機能を利用する
// =======================================
const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

// 認識結果表示エリア
const resultArea =
    document.getElementById("result");

// 1回認識ボタン
const startBtn =
    document.getElementById("startBtn");

// 長期認識ボタン
const toggleBtn =
    document.getElementById("toggleBtn");

// ブラウザが音声認識に対応しているか確認
if (!SpeechRecognition) {

    resultArea.innerText =
        "このブラウザは音声認識に対応していません。";

} else {

    // =======================================
    // 音声認識オブジェクト生成
    // =======================================
    const recognition =
        new SpeechRecognition();

    // 日本語認識
    recognition.lang = "ja-JP";

    // 途中経過を取得しない
    recognition.interimResults = false;

    // 継続認識モード
    recognition.continuous = true;

    // 長期認識モードの状態
    let longMode = false;

    // 現在認識中か判定
    let isRecognizing = false;

    // 最後に認識した時刻
    let lastRecognizedTime = Date.now();

    // =======================================
    // 1回だけ音声認識
    // =======================================
    startBtn.addEventListener("click", () => {

        // 認識中は実行しない
        if (isRecognizing) {
            return;
        }

        longMode = false;

        resultArea.innerText =
            "聞き取り中...";

        recognition.start();
    });

    // =======================================
    // 長期認識モード ON/OFF
    // =======================================
    toggleBtn.addEventListener("click", () => {

        // OFF → ON
        if (!longMode) {

            longMode = true;

            // タイマー初期化
            lastRecognizedTime = Date.now();

            if (!isRecognizing) {
                recognition.start();
            }

            toggleBtn.innerText =
                "🟢 長期マイク停止";

            resultArea.innerText =
                "常時待機中...";

        }
        // ON → OFF
        else {

            longMode = false;

            recognition.stop();

            toggleBtn.innerText =
                "🔴 長期マイク開始";

            resultArea.innerText =
                "停止しました";
        }
    });

    // =======================================
    // 音声認識開始時
    // =======================================
    recognition.onstart = () => {

        isRecognizing = true;

        console.log("開始");
    };

    // =======================================
    // 音声認識成功時
    // 認識した文字を画面に表示
    // =======================================
   recognition.onresult = (event) => {

    lastRecognizedTime = Date.now();

    const text =
        event.results[event.results.length - 1][0].transcript;

    console.log("認識結果:", text);

    resultArea.innerText =
        "認識結果 : " + text;

    // Kotodamaへ送信
    socket.emit("voiceCommand", text);
};

    // =======================================
    // エラー発生時
    // =======================================
    recognition.onerror = (event) => {

        console.log("エラー:", event.error);

        resultArea.innerText =
            "エラー : " + event.error;
    };

    // =======================================
    // 音声認識終了時
    // 長期モードの場合は自動再開する
    // =======================================
    recognition.onend = () => {

        isRecognizing = false;

        console.log("終了");

        if (longMode) {

            setTimeout(() => {

                if (!isRecognizing) {

                    try {

                        console.log("自動再開");

                        recognition.start();

                    } catch (e) {

                        console.log(e);
                    }
                }

            }, 1000);
        }
    };

    // =======================================
    // フリーズ監視
    //
    // lastRecognizedTime に保存された
    // 最終認識時刻と現在時刻を比較する。
    //
    // 一定時間認識結果が得られない場合、
    // Web Speech API が停止している可能性があるため、
    // stop()を実行して再起動を誘発する。
    // =======================================
    setInterval(() => {

        // 長期モード以外は監視しない
        if (!longMode) {
            return;
        }

        // 現在時刻取得
        const now = Date.now();

        // 最後の認識から2秒以上経過したか判定
        if (now - lastRecognizedTime > 2000) {

            console.log(
                "2秒無反応のため再起動"
            );

            try {

                // 音声認識停止
                // onendで自動再開される
                recognition.stop();

            } catch (e) {
            }
        }

    // 5秒ごとに監視する
    }, 5000);

    socket.on("connect", () => {
    console.log("接続成功");
});

socket.on("connect_error", (err) => {
    console.log("接続失敗", err);
});
}