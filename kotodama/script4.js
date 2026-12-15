// kotodama/script2.js

// ==============================
// HTML要素の取得
// ==============================
const sceneImage = document.getElementById("sceneImage");
const message = document.getElementById("message");
const timer = document.getElementById("timer");

const darkOverlay = document.getElementById("darkOverlay");
const teacherImage = document.getElementById("teacherImage");
const stationStaffImage = document.getElementById("stationStaffImage");

// ==============================
// ゲームの初期設定
// ==============================

// 制限時間は10分
let remainingTime = 10 * 60;

// ゲームが終了したか
let gameEnded = false;

// 先生のペナルティを受けたか
let teacherPenaltyApplied = false;

// 先生の出現場所をランダムに決定
const teacherLocation =
  Math.random() < 0.5 ? "stairs" : "elevator";

console.log("教師の出現場所：", teacherLocation);

// 電気の状態
let isLightOn = false;

// ドアの状態
let isDoorOpen = false;

// 現在の場所
let currentScene = "classroom";

// 駅へ向かう途中で滑ったか
let slippedOnWay = false;

// 電車の待ち時間
let trainWaitTime = 60;

// 電車待ちタイマー
let trainWaitInterval = null;

// 電車が到着したか
let trainArrived = false;

// 家に向かう途中で事故が起きたか
let accidentOnWay = false;

// 最初は消灯状態
if (darkOverlay) {
  darkOverlay.style.display = "block";
}

// ==============================
// 残り時間の表示
// ==============================
function updateTimer() {

  const minutes = Math.floor(remainingTime / 60);
  const seconds = remainingTime % 60;

  if (timer) {
    timer.textContent =
      "残り時間：" +
      minutes + ":" +
      String(seconds).padStart(2, "0");
  }
}

// ==============================
// 電車待ちタイマーの停止
// ==============================
function stopTrainWait() {

  if (trainWaitInterval !== null) {
    clearInterval(trainWaitInterval);
    trainWaitInterval = null;
  }
}

// ==============================
// ゲーム終了処理
// ==============================
function endGame(success = false) {

  if (gameEnded) return;

  gameEnded = true;

  clearInterval(countdown);
  stopTrainWait();

  if (success) {

    message.textContent =
      "無事に家に到着した！ゲームクリア！";

  } else {

    remainingTime = 0;
    updateTimer();

    message.textContent =
      "時間切れ！家に帰れなかった……";
  }
}

// ==============================
// 時間ペナルティ
// ==============================
function reduceTime(seconds) {

  if (gameEnded) return;

  remainingTime = Math.max(
    0,
    remainingTime - seconds
  );

  updateTimer();

  if (remainingTime <= 0) {
    endGame(false);
  }
}

// ==============================
// カウントダウン
// ==============================
updateTimer();

const countdown = setInterval(() => {

  if (gameEnded) return;

  remainingTime--;

  updateTimer();

  if (remainingTime <= 0) {
    endGame(false);
  }

}, 1000);

// ==============================
// 先生のペナルティ
// ==============================
function applyTeacherPenalty() {

  // 1回だけ発生
  if (teacherPenaltyApplied) return;

  teacherPenaltyApplied = true;

  // 2分減少
  reduceTime(120);
}

// ==============================
// 電車待ち開始
// ==============================
function startTrainWait() {

  if (gameEnded) return;

  stopTrainWait();

  trainWaitTime = 60;
  trainArrived = false;

  if (stationStaffImage) {
    stationStaffImage.style.display = "none";
  }

  message.textContent =
    "電車が来るまで60秒待とう！";

  trainWaitInterval = setInterval(() => {

    if (gameEnded) {
      stopTrainWait();
      return;
    }

    trainWaitTime--;

    if (trainWaitTime <= 0) {

      stopTrainWait();

      trainArrived = true;

      message.textContent =
        "電車が到着した！「電車に乗る」と言って乗り込もう！";
    }

  }, 1000);
}

// ==============================
// 電車に乗る
// ==============================
function arriveAtTrain() {

  if (gameEnded) return;

  currentScene = "train";

  sceneImage.src =
    "kotodama/images/backgrounds/train.jpg";

  // 20％の確率で事故発生
  if (Math.random() < 0.2) {

    reduceTime(60);

    if (!gameEnded) {
      message.textContent =
        "電車で事故が発生！60秒ロス！";
    }

  } else {

    message.textContent =
      "電車に乗った！事故もなく順調に進んでいる！";
  }
}

// ==============================
// 家に到着
// ==============================
function arriveAtHouse() {

  currentScene = "house";

  sceneImage.src =
    "kotodama/images/backgrounds/house.jpeg";

  endGame(true);
}

// ==============================
// 音声コマンド受信
// ==============================
socket.on("command", (text) => {

  if (gameEnded) return;

  if (typeof text !== "string") return;

  // 空白を除去
  const command = text.replace(/\s/g, "");

  console.log("受信した言葉：", text);
  console.log("判定に使う言葉：", command);

  // ==============================
  // 電気関連
  // ==============================
  if (
    command.includes("電気") ||
    command.includes("照明") ||
    command.includes("明るく") ||
    command.includes("暗く")
  ) {

    // 電気をつける
    if (
      command.includes("つけ") ||
      command.includes("点け") ||
      command.includes("明るく")
    ) {

      if (!isLightOn) {

        isLightOn = true;

        if (darkOverlay) {
          darkOverlay.style.display = "none";
        }

        message.textContent = "電気がついた！";

      } else {

        message.textContent =
          "電気はすでについている。";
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

        if (darkOverlay) {
          darkOverlay.style.display = "block";
        }

        message.textContent = "電気が消えた。";

      } else {

        message.textContent =
          "電気はすでに消えている。";
      }

    } else {

      message.textContent =
        "電気に関する言葉を認識したけど、動作が分からない。";
    }

  }

  // ==============================
  // ドア関連
  // ==============================
  else if (
    command.includes("ドア") ||
    command.includes("扉")
  ) {

    if (currentScene !== "classroom") {

      message.textContent =
        "ドアの操作は教室で行おう！";

      return;
    }

    // ドアを開ける
    if (
      command.includes("開け") ||
      command.includes("開い")
    ) {

      if (!isDoorOpen) {

        isDoorOpen = true;

        sceneImage.src =
          "kotodama/images/backgrounds/classroom_door_open.jpg";

        message.textContent = "ドアを開けた！";

      } else {

        message.textContent =
          "ドアはすでに開いている。";
      }

    }

    // ドアを閉める
    else if (
      command.includes("閉め") ||
      command.includes("閉じ")
    ) {

      if (isDoorOpen) {

        isDoorOpen = false;

        sceneImage.src =
          "kotodama/images/backgrounds/classroom.jpg";

        message.textContent = "ドアを閉めた。";

      } else {

        message.textContent =
          "ドアはすでに閉まっている。";
      }

    } else {

      message.textContent =
        "ドアに関する言葉を認識したけど、動作が分からない。";
    }

  }

  // ==============================
  // 駅員を呼ぶ
  // ==============================
  else if (
    command.includes("駅員") &&
    command.includes("呼")
  ) {

    if (
      currentScene === "station" &&
      trainWaitInterval !== null
    ) {

      if (stationStaffImage) {
        stationStaffImage.style.display = "block";
      }

      stopTrainWait();

      trainArrived = true;

      message.textContent =
        "駅員が電車を呼んでくれた！電車が到着した！「電車に乗る」と言おう！";

    } else if (currentScene === "station") {

      message.textContent =
        "もう電車は到着しているよ！";

    } else {

      message.textContent =
        "駅に着いてから駅員を呼ぼう！";
    }

  }

  // ==============================
  // 電車に乗る
  // ==============================
  else if (
    command.includes("電車") &&
    command.includes("乗")
  ) {

    if (
      currentScene === "station" &&
      trainArrived
    ) {

      if (stationStaffImage) {
        stationStaffImage.style.display = "none";
      }

      trainArrived = false;

      arriveAtTrain();

    } else if (currentScene === "station") {

      message.textContent =
        "まだ電車が到着していないよ！";

    } else if (currentScene === "train") {

      message.textContent =
        "すでに電車に乗っているよ！";

    } else {

      message.textContent =
        "まずは駅に向かおう！";
    }

  }

  // ==============================
  // 廊下に移動
  // ==============================
  else if (command.includes("廊下")) {

    if (currentScene === "classroom") {

      if (isDoorOpen) {

        currentScene = "corridor";

        sceneImage.src =
          "kotodama/images/backgrounds/corridor.jpg";

        if (teacherImage) {
          teacherImage.style.display = "none";
        }

        message.textContent =
          "廊下に移動した！";

      } else {

        message.textContent =
          "ドアが閉まっている。先にドアを開けよう！";
      }

    } else if (
      currentScene === "stairs" ||
      currentScene === "elevator"
    ) {

      currentScene = "corridor";

      sceneImage.src =
        "kotodama/images/backgrounds/corridor.jpg";

      if (teacherImage) {
        teacherImage.style.display = "none";
      }

      message.textContent =
        "廊下に戻った！";

    } else {

      message.textContent =
        "ここから廊下には移動できない。";
    }

  }

  // ==============================
  // 教室に戻る
  // ==============================
  else if (command.includes("教室に戻")) {

    if (currentScene === "corridor") {

      currentScene = "classroom";

      isDoorOpen = true;

      sceneImage.src =
        "kotodama/images/backgrounds/classroom_door_open.jpg";

      if (teacherImage) {
        teacherImage.style.display = "none";
      }

      message.textContent =
        "教室に戻った！";

    } else {

      message.textContent =
        "教室に戻るには廊下から移動しよう。";
    }

  }

  // ==============================
  // 階段に移動
  // ==============================
  else if (command.includes("階段")) {

    if (currentScene === "corridor") {

      currentScene = "stairs";

      sceneImage.src =
        "kotodama/images/backgrounds/stairs.jpeg";

      if (teacherLocation === "stairs") {

        if (teacherImage) {
          teacherImage.style.display = "block";
        }

        applyTeacherPenalty();

        if (!gameEnded) {
          message.textContent =
            "階段に先生がいる！2分の時間を失った！";
        }

      } else {

        if (teacherImage) {
          teacherImage.style.display = "none";
        }

        message.textContent =
          "階段に移動した！";
      }

    } else {

      message.textContent =
        "階段へは廊下から移動できる。";
    }

  }

  // ==============================
  // エレベーターに移動
  // ==============================
  else if (command.includes("エレベーター")) {

    if (currentScene === "corridor") {

      currentScene = "elevator";

      sceneImage.src =
        "kotodama/images/backgrounds/elevator.jpeg";

      if (teacherLocation === "elevator") {

        if (teacherImage) {
          teacherImage.style.display = "block";
        }

        applyTeacherPenalty();

        if (!gameEnded) {
          message.textContent =
            "エレベーターに先生がいる！2分の時間を失った！";
        }

      } else {

        if (teacherImage) {
          teacherImage.style.display = "none";
        }

        message.textContent =
          "エレベーターに移動した！";
      }

    } else {

      message.textContent =
        "エレベーターへは廊下から移動できる。";
    }

  }

  // ==============================
  // 学校の外に移動
  // ==============================
  else if (
    command.includes("学校の外") ||
    command.includes("校門")
  ) {

    if (
      currentScene === "stairs" ||
      currentScene === "elevator"
    ) {

      currentScene = "school_gate";

      sceneImage.src =
        "kotodama/images/backgrounds/school_gate.jpg";

      if (teacherImage) {
        teacherImage.style.display = "none";
      }

      message.textContent =
        "学校の外に出た！駅に向かおう！";

    } else {

      message.textContent =
        "学校の外へは階段かエレベーターから移動できる。";
    }

  }

  // ==============================
  // 駅に向かう
  // ==============================
  else if (command.includes("駅")) {

    // 滑った後に再挑戦
    if (
      currentScene === "road" &&
      slippedOnWay
    ) {

      slippedOnWay = false;

      currentScene = "station";

      sceneImage.src =
        "kotodama/images/backgrounds/station.jpeg";

      startTrainWait();

    }

    // 学校の外から駅へ
    else if (currentScene === "school_gate") {

      // 30％の確率で滑る
      if (Math.random() < 0.3) {

        slippedOnWay = true;

        currentScene = "road";

        sceneImage.src =
          "kotodama/images/backgrounds/road.jpg";

        reduceTime(30);

        if (!gameEnded) {
          message.textContent =
            "水たまりで滑ってしまった！30秒ロス！もう一度駅に向かおう！";
        }

      } else {

        currentScene = "station";

        sceneImage.src =
          "kotodama/images/backgrounds/station.jpeg";

        startTrainWait();
      }

    } else {

      message.textContent =
        "駅へは学校の外から向かおう。";
    }

  }

  // ==============================
  // 家に向かう
  // ==============================
  else if (command.includes("家")) {

    // 事故後にもう一度家へ向かう
    if (
      currentScene === "road" &&
      accidentOnWay
    ) {

      accidentOnWay = false;

      arriveAtHouse();

    }

    // 電車から家へ
    else if (currentScene === "train") {

      // 30％の確率で事故
      if (Math.random() < 0.3) {

        accidentOnWay = true;

        currentScene = "road";

        sceneImage.src =
          "kotodama/images/backgrounds/accident.jpg";

        reduceTime(60);

        if (!gameEnded) {
          message.textContent =
            "家に向かう途中で事故が起きた！60秒ロス！もう一度家に向かおう！";
        }

      } else {

        arriveAtHouse();
      }

    } else {

      message.textContent =
        "家へは電車から向かおう。";
    }

  }

 // ==============================
// ドラえもん召喚コマンド
// ==============================
else if (
    command.includes("ドラえもん") ||
    command.includes("どらえもん")
) {

    // ドラえもんのセリフを表示
    message.textContent =
        'ドラえもん「ぼくドラえもん！ ぼくに任せて！」';

    // ドラえもん召喚
    summonDoraemon();

    // 3秒後にセリフを変更
    setTimeout(() => {

        message.textContent =
            'ドラえもん「どこでもドア〜！これで家に帰れるよ！」';

    }, 3000);

}


// ==============================
// 演出用コマンド
// ==============================
else if (

    // 地震
    command.includes("地震") ||
    command.includes("揺れて") ||
    command.includes("揺れろ") ||
    command.includes("揺らして") ||
    command.includes("大地よ") ||

    // 津波
    command.includes("津波") ||
    command.includes("大波") ||
    command.includes("波が来て") ||
    command.includes("波よ") ||

    // 竜巻
    command.includes("竜巻") ||
    command.includes("たつまき") ||
    command.includes("トルネード") ||
    command.includes("旋風") ||
    command.includes("風よ") ||

    // 隕石
    command.includes("隕石") ||
    command.includes("いんせき") ||
    command.includes("メテオ")

) {

    // 演出は別のJSファイルに任せる
    console.log("演出用コマンド：", command);

}


// ==============================
// 未対応コマンド
// ==============================
else {

    message.textContent =
        "「" + text + "」に対応する現象はありません。";

}

});