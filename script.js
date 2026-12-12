
// Get the calculator display
const display = document.getElementById("result");

// Get all calculator buttons
const buttons = document.querySelectorAll("button");

// Variables to store calculations
let firstNumber = "";
let operator = "";
let secondNumber = "";

// Listen for button clicks
buttons.forEach(button => {
    button.addEventListener("click", () => {

        let value = button.textContent;

        // Clear the calculator
        if (value === "AC") {
            display.value = "0";
            firstNumber = "";
            secondNumber = "";
            operator = "";
        }

        // Delete the last character
        else if (value === "DEL") {
            display.value = display.value.slice(0, -1) || "0";
        }

        // Handle numbers and decimal points
        else if (!isNaN(value) || value === ".") {
            if (display.value === "0") {
                display.value = value;
            } else {
                display.value += value;
            }
        }

        // Store the operator
        else if (["+", "-", "*", "/", "%"].includes(value)) {
            firstNumber = display.value;
            operator = value;
            display.value = "0";
        }

        // Perform calculation
        else if (value === "=") {
            secondNumber = display.value;

            let num1 = Number(firstNumber);
            let num2 = Number(secondNumber);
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
                    result = num2 !== 0 ? num1 / num2 : "Error";
                    break;

                case "%":
                    result = num1 % num2;
                    break;
            }

            display.value = result ?? "0";

            firstNumber = "";
            secondNumber = "";
            operator = "";
        }

    });
});
