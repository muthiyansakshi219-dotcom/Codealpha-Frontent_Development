const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const clearBtn = document.getElementById("clear");
const equalsBtn = document.getElementById("equals");

let expression = "";

// Handle button clicks
buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.getAttribute("data-value");
    if (value !== null) {
      expression += value;
      display.value = expression;
    }
  });
});

// Handle clear
clearBtn.addEventListener("click", () => {
  expression = "";
  display.value = "";
});

// Handle equals
equalsBtn.addEventListener("click", () => {
  try {
    expression = eval(expression).toString();
    display.value = expression;
  } catch (err) {
    display.value = "Error";
    expression = "";
  }
});

// Handle keyboard input
document.addEventListener("keydown", (e) => {
  const allowedKeys = "0123456789+-*/.=EnterBackspace";
  if (!allowedKeys.includes(e.key)) return;

  if (e.key === "Enter" || e.key === "=") {
    try {
      expression = eval(expression).toString();
      display.value = expression;
    } catch (err) {
      display.value = "Error";
      expression = "";
    }
  } else if (e.key === "Backspace") {
    expression = expression.slice(0, -1);
    display.value = expression;
  } else {
    expression += e.key;
    display.value = expression;
  }
});
