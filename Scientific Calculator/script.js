const screen = document.getElementById("screen");
const buttons = document.querySelectorAll(".btns button");
const btnDeg = document.getElementById("btn-deg");
const btnRad = document.getElementById("btn-rad");

let angleMode = "DEG";

const toRad = d => d * Math.PI / 180;

const fmt = n => {
  if (!isFinite(n)) return "Infinity";
  const v = Math.abs(n) < 1e-12 ? 0 : n;
  return Number(v.toPrecision(12)).toString();
};

function preprocess(expr) {
  return expr
    .replace(/÷/g, "/")
    .replace(/[x×]/g, "*")
    .replace(/%/g, "/100")
    .replace(/\^/g, "**")
    .replace(/π/g, "Math.PI")
    .replace(/ℯ/g, "Math.E")
    .replace(/√/g, "Math.sqrt")
    .replace(/\blog\(/g, "Math.log10(")
    .replace(/\bsin\(/g, angleMode === "DEG" ? "Math.sin(toRad(" : "Math.sin(")
    .replace(/\bcos\(/g, angleMode === "DEG" ? "Math.cos(toRad(" : "Math.cos(")
    .replace(/\btan\(/g, angleMode === "DEG" ? "Math.tan(toRad(" : "Math.tan(");
}

function evaluateExpression() {
  const raw = screen.value || "0";
  const expr = preprocess(raw);
  return eval(expr);
}

function factorial(n) {
  n = Math.floor(n);
  if (n < 0) return NaN;
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const val = btn.innerText;

    if (btn.id === "ac") {
      screen.value = "";
      return;
    }

    if (btn.id === "ce") {
      screen.value = screen.value.slice(0, -1);
      return;
    }

    if (btn.id === "eval") {
      try {
        const result = evaluateExpression();
        screen.value = fmt(result);
      } catch {
        screen.value = "Error";
      }
      return;
    }

    if (btn.dataset.func) {
      const f = btn.dataset.func;

      switch (f) {
        case "sin": screen.value += "sin("; break;
        case "cos": screen.value += "cos("; break;
        case "tan": screen.value += "tan("; break;
        case "sqrt": screen.value += "√("; break;
        case "log": screen.value += "log("; break;
        case "pow": screen.value += "^"; break;
        case "pi": screen.value += "π"; break;
        case "e": screen.value += "ℯ"; break;
        case "fact": {
          try {
            const n = evaluateExpression();
            const res = factorial(n);
            screen.value = isNaN(res) ? "Error" : fmt(res);
          } catch {
            screen.value = "Error";
          }
          break;
        }
      }
      return;
    }

    screen.value += val;
  });
});

btnDeg.addEventListener("click", () => {
  angleMode = "DEG";
  btnDeg.classList.add("active");
  btnRad.classList.remove("active");
});

btnRad.addEventListener("click", () => {
  angleMode = "RAD";
  btnRad.classList.add("active");
  btnDeg.classList.remove("active");
});
    