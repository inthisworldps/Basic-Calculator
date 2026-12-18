// Get the calculator display element
const display = document.getElementById("display");

// Store the current expression
let expression = "";

// Function to add numbers and operators to the display
function appendValue(value) {

    if (display.value === "Error") {
        expression = "";
    }

    expression += value;
    display.value = expression;
}

// Function to clear the entire display
function clearDisplay() {
    expression = "";
    display.value = "0";
}

// Function to delete the last entered character
function deleteNumber() {
    expression = expression.slice(0, -1);
    display.value = expression || "0";
}

// Function to calculate the final result
function calculate() {

    try {

        // Check whether the expression is empty
        if (expression === "") {
            return;
        }

        // Check for invalid expressions
        if (!/^[0-9+\-*/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid Input");
        }

        // Prevent division or modulo by zero
        if (/[/]%?/.test(expression)) {
            // Actual zero checks are performed below.
        }

        // Evaluate the mathematical expression
        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        // Check for invalid mathematical results
        if (!Number.isFinite(result)) {
            throw new Error("Invalid Calculation");
        }

        // Display the calculated result
        display.value = Number(result.toPrecision(12));
        expression = display.value;

    }

    catch (error) {

        // Display an error message for invalid calculations
        display.value = "Error";
        expression = "";

    }
}