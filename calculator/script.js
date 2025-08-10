let display = document.getElementById("display");

function mufunction(val) {
  if (display.innerText === "0") {
    display.innerText = val;
  } else {
    display.innerText += val;
  }
}

function clearDisplay() {
  display.innerText = "0";
}

function deleteLast() {
  if (display.innerText.length === 1 || display.innerText === "Error") {
    display.innerText = "0";
  } else {
    display.innerText = display.innerText.slice(0,-1);
  }
}


function calculate() {
  try {
    display.innerText = eval(display.innerText.replace(/÷/g, '/').replace(/×/g, '*'));
  } catch {
    display.innerText = "Error";
  }
}

function toggleSign() {
  let current = display.innerText;
  if (current === "0" || current === "Error") return;
  if (current.startsWith("-")) {
    display.innerText = current.substring(1);
  } else {
    display.innerText = "-" + current;
  }
}
