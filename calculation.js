let exit = false;

while (!exit) {
  let operator = prompt("Enter operator (+, -, *, /, %) or 'exit' to quit:");

  if (operator.toLowerCase() === "exit") {
    exit = true;
    console.log("Calculator exited.");
    break;
  }

  let num1 = Number(prompt("Enter first number:"));
  let num2 = Number(prompt("Enter second number:"));
  let result;

  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
      break;
    case "%":
      result = num2 !== 0 ? num1 % num2 : "Cannot divide by zero";
      break;
    default:
      result = "Invalid operator! Use +, -, *, /, or %.";
  }
  prompt(`Result: ${result}`);
}
