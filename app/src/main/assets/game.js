const levels = [
  {
    title: "المفتاح الأول",
    clue: "٤",
    prompt: "أي رمز يكمل المتتابعة؟  2، 4، 8، ؟",
    type: "choices",
    choices: ["10", "12", "16", "18"],
    answer: "16"
  },
  {
    title: "حجرة الظل",
    clue: "الأكبر",
    prompt: "اختر أصغر رقم زوجي أكبر من 7.",
    type: "choices",
    choices: ["6", "8", "10", "12"],
    answer: "8"
  },
  {
    title: "رمز الساعة",
    clue: "۳",
    prompt: "أدخل الرمز الظاهر على الجدار: ثلاث مرات.",
    type: "code",
    code: "333"
  },
  {
    title: "معادلة الباب",
    clue: "٢",
    prompt: "اجمع القيم، ثم أخرج الرقم الوحيد: 5 + 5 - 8.",
    type: "choices",
    choices: ["1", "2", "3", "4"],
    answer: "2"
  },
  {
    title: "الختم الأخير",
    clue: "٩",
    prompt: "ما الحرف الذي يتبقى؟ أ، ب، ت، ث، ج، ؟",
    type: "choices",
    choices: ["ح", "د", "خ", "ر"],
    answer: "ح"
  }
];

let level = Number(localStorage.getItem("escape3d_level") || 0);
let remaining = 120;
let timerId = null;
let code = "";

const $ = (id) => document.getElementById(id);

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((screen) => screen.classList.remove("active"));
  $(id).classList.add("active");
}

function formatTime(seconds) {
  const min = String(Math.floor(seconds / 60)).padStart(2, "0");
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function startTimer() {
  clearInterval(timerId);
  remaining = 120;
  $("timer").textContent = formatTime(remaining);
  timerId = setInterval(() => {
    remaining -= 1;
    $("timer").textContent = formatTime(remaining);
    if (remaining <= 0) {
      clearInterval(timerId);
      $("message").textContent = "انتهى الوقت — أعد المحاولة";
      $("message").className = "message";
      setTimeout(loadLevel, 900);
    }
  }, 1000);
}

function loadLevel() {
  if (level >= levels.length) {
    finishGame();
    return;
  }

  showScreen("game");
  const current = levels[level];
  $("levelLabel").textContent = `${current.title} · ${level + 1}/${levels.length}`;
  $("progressBar").style.width = `${((level + 1) / levels.length) * 100}%`;
  $("clue").textContent = current.clue;
  $("prompt").textContent = current.prompt;
  $("message").textContent = "";
  $("message").className = "message";
  startTimer();

  if (current.type === "choices") renderChoices(current);
  if (current.type === "code") renderCode(current);
}

function renderChoices(current) {
  const puzzle = $("puzzle");
  puzzle.innerHTML = "";
  puzzle.className = "puzzle";
  current.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.className = "choice";
    button.textContent = choice;
    button.onclick = () => {
      if (choice === current.answer) {
        button.classList.add("selected");
        success();
      } else {
        button.classList.remove("selected");
        $("message").textContent = "إجابة خاطئة، فكّر مرة أخرى";
      }
    };
    puzzle.appendChild(button);
  });
}

function renderCode(current) {
  code = "";
  const puzzle = $("puzzle");
  puzzle.innerHTML = "";
  puzzle.className = "puzzle";

  const display = document.createElement("div");
  display.className = "code-display";
  display.id = "codeDisplay";
  display.textContent = "---";
  puzzle.appendChild(display);

  const pad = document.createElement("div");
  pad.className = "digits";
  ["1","2","3","4","5","6","7","8","9","حذف","0","فتح"].forEach((label) => {
    const button = document.createElement("button");
    if (label === "فتح") button.className = "submit";
    else button.className = "digit";
    button.textContent = label;
    button.onclick = () => {
      if (label === "حذف") code = code.slice(0, -1);
      else if (label === "فتح") {
        if (code === current.code) success();
        else $("message").textContent = "الرمز غير صحيح";
      } else if (code.length < 3) code += label;
      $("codeDisplay").textContent = code ? code.padEnd(3, "-") : "---";
    };
    pad.appendChild(button);
  });
  puzzle.appendChild(pad);
}

function success() {
  clearInterval(timerId);
  $("message").textContent = "مفتاح صحيح!";
  $("message").className = "message ok";
  level += 1;
  localStorage.setItem("escape3d_level", String(level));
  setTimeout(loadLevel, 700);
}

function finishGame() {
  clearInterval(timerId);
  showScreen("win");
  $("winText").textContent = "تم فتح الباب الأخير وحلّ خمسة ألغاز بنجاح.";
  localStorage.removeItem("escape3d_level");
  level = 0;
}

$("continueBtn").onclick = () => loadLevel();
$("resetBtn").onclick = () => {
  level = 0;
  localStorage.removeItem("escape3d_level");
  loadLevel();
};
$("backBtn").onclick = () => {
  clearInterval(timerId);
  showScreen("menu");
};
$("playAgainBtn").onclick = () => {
  level = 0;
  localStorage.removeItem("escape3d_level");
  loadLevel();
};
