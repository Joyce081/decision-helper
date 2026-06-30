// 决定助手 - 主逻辑
// 所有随机结果都经过 3-2-1 倒计时后揭晓

// ===== Tab 切换 =====
const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    tabs.forEach((t) => t.classList.toggle("active", t === tab));
    panels.forEach((p) =>
      p.classList.toggle("active", p.dataset.panel === target)
    );
  });
});

// ===== 通用 3-2-1 倒计时 =====
// 在结果区依次显示 3 → 2 → 1（每个数字弹入动画），结束后调用 reveal() 揭晓结果
function countdown(box, textEl, reveal) {
  box.classList.add("counting");
  textEl.style.color = ""; // 清除内联颜色，统一使用 .counting 样式

  const showNumber = (num) => {
    textEl.textContent = num + "秒后揭晓...";
    textEl.animate(
      [{ opacity: 0.2 }, { opacity: 1 }],
      { duration: 280, easing: "ease-out" }
    );
  };

  showNumber(3);
  let n = 3;
  const timer = setInterval(() => {
    n -= 1;
    if (n > 0) {
      showNumber(n);
    } else {
      clearInterval(timer);
      box.classList.remove("counting");
      reveal();
    }
  }, 1000);
}

// ===== 1. 挑数字 =====
const numMin = document.getElementById("num-min");
const numMax = document.getElementById("num-max");
const numBtn = document.getElementById("number-btn");
const numBox = document.getElementById("number-result");
const numText = numBox.querySelector(".result-text");

numBtn.addEventListener("click", () => {
  if (numBtn.disabled) return;
  numBtn.disabled = true;
  countdown(numBox, numText, () => {
    let min = parseInt(numMin.value, 10);
    let max = parseInt(numMax.value, 10);
    if (Number.isNaN(min)) min = 0;
    if (Number.isNaN(max)) max = 9;
    if (min > max) [min, max] = [max, min];
    numText.textContent = Math.floor(Math.random() * (max - min + 1)) + min;
    numBtn.disabled = false;
  });
});

// ===== 2. 吉凶判断 =====
const luckBtn = document.getElementById("luck-btn");
const luckBox = document.getElementById("luck-result");
const luckText = luckBox.querySelector(".result-text");

luckBtn.addEventListener("click", () => {
  if (luckBtn.disabled) return;
  luckBtn.disabled = true;
  luckBox.classList.remove("good", "bad");
  countdown(luckBox, luckText, () => {
    const isGood = Math.random() < 0.5;
    luckBox.classList.add(isGood ? "good" : "bad");
    luckText.textContent = isGood ? "吉" : "凶";
    luckBtn.disabled = false;
  });
});

// ===== 3. 挑颜色（红橙黄绿青蓝紫粉）=====
const colors = [
  { name: "红", hex: "#ef4444" },
  { name: "橙", hex: "#f97316" },
  { name: "黄", hex: "#eab308" },
  { name: "绿", hex: "#22c55e" },
  { name: "青", hex: "#06b6d4" },
  { name: "蓝", hex: "#3b82f6" },
  { name: "紫", hex: "#a855f7" },
  { name: "粉", hex: "#ec4899" },
];

const colorBtn = document.getElementById("color-btn");
const colorBox = document.getElementById("color-result");
const colorSwatch = document.getElementById("color-swatch");
const colorText = document.getElementById("color-text");
let lastColorIndex = -1;

colorBtn.addEventListener("click", () => {
  if (colorBtn.disabled) return;
  colorBtn.disabled = true;
  countdown(colorBox, colorText, () => {
    let i;
    do {
      i = Math.floor(Math.random() * colors.length);
    } while (i === lastColorIndex && colors.length > 1);
    lastColorIndex = i;
    const c = colors[i];
    colorSwatch.style.background = c.hex;
    colorText.textContent = c.name;
    colorText.style.color = c.hex;
    colorBtn.disabled = false;
  });
});

// ===== 4. 自定义随机 =====
const customInput = document.getElementById("custom-input");
const customBtn = document.getElementById("custom-btn");
const customBox = document.getElementById("custom-result");
const customText = customBox.querySelector(".result-text");

customBtn.addEventListener("click", () => {
  if (customBtn.disabled) return;
  const opts = customInput.value
    .split(/[\n,，、]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  if (opts.length === 0) {
    customText.style.color = "var(--bad)";
    customText.textContent = "请先输入选项";
    return; // 输入无效，不进入倒计时
  }

  customBtn.disabled = true;
  countdown(customBox, customText, () => {
    if (opts.length === 1) {
      customText.style.color = "var(--ink-soft)";
      customText.textContent = "只有一个：" + opts[0];
    } else {
      customText.style.color = "";
      customText.textContent =
        opts[Math.floor(Math.random() * opts.length)];
    }
    customBtn.disabled = false;
  });
});
