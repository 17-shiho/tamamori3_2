
//kotodama/script2.js

const socket = io();

const sceneImage = document.getElementById("sceneImage");
const message = document.getElementById("message");
//suganuma
// 残り時間の設定（10分）
const timer = document.getElementById("timer");
let remainingTime = 10 * 60;

// 先生のペナルティを受けたか
let teacherPenaltyApplied = false;

// 1秒ごとに残り時間を更新
const countdown = setInterval(() => {

    remainingTime--;

    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    timer.textContent =
        "残り時間：" +
        minutes + ":" +
        String(seconds).padStart(2, "0");

    // 時間切れ
    if (remainingTime <= 0) {
        clearInterval(countdown);
        timer.textContent = "残り時間：0:00";
        message.textContent = "時間切れ！家に帰れなかった……";
    }

}, 1000);

// 先生に見つかったときのペナルティ
function applyTeacherPenalty() {

    // すでにペナルティを受けていたら何もしない
    if (teacherPenaltyApplied) {
        return;
    }

    teacherPenaltyApplied = true;

    // 2分減らす
    remainingTime = Math.max(0, remainingTime - 120);

    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    timer.textContent =
        "残り時間：" +
        minutes + ":" +
        String(seconds).padStart(2, "0");

    // 時間切れならカウントダウンを停止
    if (remainingTime <= 0) {
        clearInterval(countdown);
        message.textContent = "時間切れ！家に帰れなかった……";
    }
}

// 電車待ちを開始する
function startTrainWait() {

    trainWaitTime = 60;

    // すでに動いている待ち時間タイマーがあれば停止
    if (trainWaitInterval !== null) {
        clearInterval(trainWaitInterval);
    }

    message.textContent = "電車が来るまで60秒待とう!";

    trainWaitInterval = setInterval(() => {

        trainWaitTime--;

        // 60秒経過したら電車が到着
        if (trainWaitTime <= 0) {

            clearInterval(trainWaitInterval);
            trainWaitInterval = null;

            stationStaffImage.style.display = "none";

            trainArrived = true;

            message.textContent =
                "電車が到着した！「電車に乗る」と言って乗り込もう！";
        }

    }, 1000);
}

// 電車が到着したときのランダムイベント
function arriveAtTrain() {

    currentScene = "train";
    sceneImage.src = "images/backgrounds/train.jpg";

    // 20％の確率で事故が発生
    if (Math.random() < 0.2) {

        // 60秒のペナルティ
        remainingTime = Math.max(0, remainingTime - 60);

        const minutes = Math.floor(remainingTime / 60);
        const seconds = remainingTime % 60;

        timer.textContent =
            "残り時間：" +
            minutes + ":" +
            String(seconds).padStart(2, "0");

        if (remainingTime <= 0) {
            clearInterval(countdown);
            message.textContent =
                "電車で事故が発生！時間切れで家に帰れなかった……";
        } else {
            message.textContent =
                "電車で事故が発生！運転が再開するまで60秒ロス！";
        }

    } else {

        message.textContent =
            "電車に乗った！「電車を降りる」で電車から降りよう！";

    }
}

const darkOverlay = document.getElementById("darkOverlay");

const teacherImage = document.getElementById("teacherImage");

const stationStaffImage = document.getElementById("stationStaffImage");

// 教師の出現場所をランダムに決める
const teacherLocation = Math.random() < 0.5 ? "stairs" : "elevator";

console.log("教師の出現場所：", teacherLocation);


// 電気の初期状態
let isLightOn = false;

// ドアの初期状態
let isDoorOpen = false;

// 現在いる場所
let currentScene = "classroom";

// 駅に向かう途中で滑ったか
let slippedOnWay = false;

// 電車が来るまでの待ち時間
let trainWaitTime = 60;

// 電車待ちのタイマー
let trainWaitInterval = null;

// 電車が到着したか
let trainArrived = false;

// 家に向かう途中で滑ったか
let accidentOnWay = false;

// 最初は電気OFF
darkOverlay.style.display = "block";

socket.on("command", (text) => {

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

    // ドアに関する言葉か確認
    else if (
        command.includes("ドア") ||
        command.includes("扉")
    ) {

        // ドアを開ける
        if (
            command.includes("開け") ||
            command.includes("開い")
        ) {

            if (!isDoorOpen) {
                isDoorOpen = true;
                sceneImage.src = "images/backgrounds/classroom_door_open.jpg";
                message.textContent = "ドアを開けた！";
            } else {
                message.textContent = "ドアはすでに開いている。";
            }

        }

        // ドアを閉める
        else if (
            command.includes("閉め") ||
            command.includes("閉じ")
        ) {

            if (isDoorOpen) {
                isDoorOpen = false;
                sceneImage.src = "images/backgrounds/classroom.jpg";
                message.textContent = "ドアを閉めた。";
            } else {
                message.textContent = "ドアはすでに閉まっている。";
            }

        }

        else {
            message.textContent = "ドアに関する言葉を認識したけど、動作が分からない。";
        }

    }

        
    // 場所の移動
    else if (
        command.includes("廊下") ||
        command.includes("教室に戻") ||
        command.includes("階段") ||
        command.includes("エレベーター") ||
        command.includes("学校の外") ||
        command.includes("校門") ||
        command.includes("駅") ||
        command.includes("電車") ||
        command.includes("家") ||
        command.includes("部屋") ||
        command.includes("寝")
    ) {

        // 駅員を呼ぶ
if (
    command.includes("駅員") &&
    command.includes("呼")
) {

    if (currentScene === "station" && trainWaitInterval !== null) {

        // 駅員を表示
        stationStaffImage.style.display = "block";

        // 電車待ちを終了
        clearInterval(trainWaitInterval);
        trainWaitInterval = null;

        // 電車がすぐに到着
        trainArrived = true;

        message.textContent =
            "駅員が電車を呼んでくれた！電車が到着した！「電車に乗る」と言って乗り込もう！";
    } else if (currentScene === "station") {

        message.textContent = "もう電車は到着しているよ！";

    } else {

        message.textContent = "駅に着いてから駅員を呼ぼう！";

    }

}

        // 電車に乗る
        else if (
            command.includes("電車") &&
            command.includes("乗")
        ) {

            if (currentScene === "station" && trainArrived) {

                // 駅員の画像を消す
                stationStaffImage.style.display = "none";

                // 電車内に移動して事故判定
                trainArrived = false;
                arriveAtTrain();

            } else if (currentScene === "station") {

                message.textContent = "まだ電車が到着していないよ！";

            } else if (currentScene === "train") {

                message.textContent = "すでに電車に乗っているよ！";

            } else {

                message.textContent = "まずは駅に向かおう！";

            }

        }

        // 廊下に移動
        else if (command.includes("廊下")) {

            if (currentScene === "classroom") {

                if (isDoorOpen) {
                    currentScene = "corridor";
                    sceneImage.src = "images/backgrounds/corridor.jpg";
                    teacherImage.style.display = "none";
                    message.textContent = "廊下に移動した！";
                } else {
                    message.textContent = "ドアが閉まっている。先にドアを開けよう！";
                }

            } else if (
                currentScene === "stairs" ||
                currentScene === "elevator"
            ) {
                currentScene = "corridor";
                sceneImage.src = "images/backgrounds/corridor.jpg";
                teacherImage.style.display = "none";
                message.textContent = "廊下に戻った！";

            } else {
                message.textContent = "すでに廊下にいる。";
            }

        }

        // 教室に戻る
        else if (command.includes("教室に戻")) {

            if (currentScene === "corridor") {
                currentScene = "classroom";
                isDoorOpen = true;
                sceneImage.src = "images/backgrounds/classroom_door_open.jpg";
                teacherImage.style.display = "none";
                message.textContent = "教室に戻った！";
            } else {
                message.textContent = "教室に戻るには廊下から移動しよう。";
            }

        }

        // 階段に移動
        else if (command.includes("階段")) {

            if (currentScene === "corridor") {
                currentScene = "stairs";
                sceneImage.src = "images/backgrounds/stairs.jpeg";

                if (teacherLocation === "stairs") {
                    teacherImage.style.display = "block";
                    applyTeacherPenalty();

                    if (remainingTime > 0) {
                        message.textContent = "階段に先生がいる!!2分の時間を失った!";
                    }
                } else {
                    teacherImage.style.display = "none";
                    message.textContent = "階段に移動した！";
                }

            } else {
                message.textContent = "階段へは廊下から移動できる。";
            }

        }

        // エレベーターに移動
        else if (command.includes("エレベーター")) {

            if (currentScene === "corridor") {
                currentScene = "elevator";
                sceneImage.src = "images/backgrounds/elevator.jpeg";

                if (teacherLocation === "elevator") {
                    teacherImage.style.display = "block";
                    applyTeacherPenalty();

                    if (remainingTime > 0) {
                        message.textContent = "エレベーターに先生がいる!!2分の時間を失った!";
                    }
                } else {
                    teacherImage.style.display = "none";
                    message.textContent = "エレベーターに移動した！";
                }

            } else {
                message.textContent = "エレベーターへは廊下から移動できる。";
            }

        }

                // 学校の外に移動
        else if (
            command.includes("学校の外") ||
            command.includes("校門")
        ) {

            if (
                currentScene === "stairs" ||
                currentScene === "elevator"
            ) {

                currentScene = "school_gate";
                sceneImage.src = "images/backgrounds/school_gate.jpg";
                teacherImage.style.display = "none";

                message.textContent = "学校の外に出た！家に向かおう！";

            } else {
                message.textContent = "学校の外へは階段かエレベーターから移動できる。";
            }

        }

                // 駅に向かう
        else if (command.includes("駅")) {

            // 滑った後、もう一度駅に向かう
            if (currentScene === "road" && slippedOnWay) {

                currentScene = "station";
                sceneImage.src = "images/backgrounds/station.jpeg";

                message.textContent = "もう一度歩いて、駅に到着した！";

                startTrainWait();

            }

            // 学校の外から駅に向かう
            else if (currentScene === "school_gate") {

                // 30％の確率で滑る
                if (Math.random() < 0.3) {

                    slippedOnWay = true;
                    currentScene = "road";

                    sceneImage.src = "images/backgrounds/road.jpg";

                    // 30秒のペナルティ
                    remainingTime = Math.max(0, remainingTime - 30);

                    const minutes = Math.floor(remainingTime / 60);
                    const seconds = remainingTime % 60;

                    timer.textContent =
                        "残り時間：" +
                        minutes + ":" +
                        String(seconds).padStart(2, "0");

                    message.textContent =
                        "水たまりで滑ってしまった!30秒ロス!";

                    // 時間切れ
                    if (remainingTime <= 0) {
                        clearInterval(countdown);
                        message.textContent =
                            "時間切れ！家に帰れなかった……";
                    }

                } else {

                    // 滑らなかった場合は駅に到着
                    currentScene = "station";
                    sceneImage.src = "images/backgrounds/station.jpeg";

                    message.textContent = "無事に駅に到着した！";

                    startTrainWait();

                }

            } else {

                message.textContent = "駅へは学校の外から向かおう。";

            }

        }

        // 電車を降りる
    else if (
        command.includes("電車") &&
        command.includes("降")
    ) {

        if (currentScene === "train") {

            currentScene = "station";
            sceneImage.src = "images/backgrounds/station.jpeg";

            message.textContent = "電車を降りた！家に向かおう！";

        } else {
            message.textContent = "電車に乗っていないのに降りることはできない。";
        }

    }

        // 家に向かう
        else if (command.includes("家")) {

            // 事故が起きた後、もう一度家に向かう
            if (currentScene === "road" && accidentOnWay) {

                currentScene = "house";
                sceneImage.src = "images/backgrounds/house.png";

                message.textContent = "事故の後、無事に家に到着した！";


            }

            // 駅から家に向かう
            else if (currentScene === "station") {

                // 30％の確率で滑る
                if (Math.random() < 0.3) {

                    accidentOnWay = true;
                    currentScene = "road";

                    sceneImage.src = "images/backgrounds/accident.jpg";

                    // 60秒のペナルティ
                    remainingTime = Math.max(0, remainingTime - 60);

                    const minutes = Math.floor(remainingTime / 60);
                    const seconds = remainingTime % 60;

                    timer.textContent =
                        "残り時間：" +
                        minutes + ":" +
                        String(seconds).padStart(2, "0");

                    message.textContent =
                        "事故が起きた!60秒ロス!";

                    // 時間切れ
                    if (remainingTime <= 0) {
                        clearInterval(countdown);
                        message.textContent =
                            "時間切れ！家に帰れなかった……";
                    }

                } else {

                    // 事故らなかった場合は家に到着
                    currentScene = "house";
                    sceneImage.src = "images/backgrounds/house.png";

                    message.textContent = "無事に家に到着した！";


                }

            } else {

                message.textContent = "まずは電車に乗ってから家に向かおう！";

            }
                

    }
     // 部屋に行く
else if (command.includes("部屋")) {

    if (currentScene === "house") {

        currentScene = "room";
        sceneImage.src = "images/backgrounds/room.png";

        message.textContent = "自分の部屋に着いた！あとは寝るだけ！";

    } else {
        message.textContent = "まずは家に帰ろう！";
    }

}

// 寝る
else if (command.includes("寝")) {

    if (currentScene === "room") {

        // 70％の確率でペナルティ
        if (Math.random() < 0.7) {

            remainingTime = Math.max(0, remainingTime - 120);

            const minutes = Math.floor(remainingTime / 60);
            const seconds = remainingTime % 60;

            timer.textContent =
                "残り時間：" +
                minutes + ":" +
                String(seconds).padStart(2, "0");

            if (remainingTime <= 0) {
                clearInterval(countdown);
                message.textContent = "時間切れ！ゲーム失敗……";
            } else {
                sceneImage.src = "images/backgrounds/game.jpeg";
                message.textContent = "最後の試練発生！120秒のペナルティ！もう一度寝よう！";
            }

        } else {

            // ゲームクリア
            currentScene = "gameclear";
            sceneImage.src = "images/backgrounds/gameclear.png";

            clearInterval(countdown);
            message.textContent = "おめでとう！無事に家に帰って眠れた！ゲームクリア！";

        }

    } else {
        message.textContent = "まずは自分の部屋に行こう！";
    }
}

}



else {
    message.textContent = "「" + text + "」に対応する現象はありません。";
}



});
