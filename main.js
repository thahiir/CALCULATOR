const display = document.querySelector("#display");
const card = document.querySelector(".card");

card.addEventListener("click", (e) => {
  if (!e.target.matches("button")) return;

  const btn = e.target;
  const value = btn.dataset.value;
  const action = btn.dataset.action;
  const lastChar = display.value.slice(-1);


  if (action === "Clear") {
    display.value = "";
    return;
  }

  
  if (action === "backspace") {
    display.value = display.value.slice(0, -1);
    return;
  }


  if (value === "=") {
    if (display.value) {
      calculate();
    }
    return;
  }

  
  const isOperator = ["+", "-", "*", "/"].includes(value);
  const lastIsOperator = ["+", "-", "*", "/"].includes(lastChar);

  if (isOperator) {
    if (display.value === "") return;
    if (lastIsOperator) return;
  }

  
  display.value += value;
});

function calculate() {
  const input = display.value.trim();
  const operatorMatch = input.match(/[+\-*/]/);

  if (!operatorMatch) return;

  const operator = operatorMatch[0];
  const parts = input.split(operator);

  // Basic check for two numbers
  if (parts.length !== 2 || parts[1] === "") {
    return; 
  }

  const num1 = parseFloat(parts[0]);
  const num2 = parseFloat(parts[1]);

  let result;
  switch (operator) {
    case "+": result = num1 + num2; break;
    case "-": result = num1 - num2; break;
    case "*": result = num1 * num2; break;
    case "/": 
      if (num2 === 0) {
        alert("Cannot divide by zero");
        display.value = "";
        return;
      }
      result = num1 / num2; 
      break;
  }

  // Round to avoid long floating point issues (e.g., 0.1 + 0.2)
  display.value = Math.round(result * 1000000) / 1000000;
}