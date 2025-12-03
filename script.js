
// Operation variables
let currentOperator = null;
let waitingForOperator = true;
let currentCalculation = 0;
let operand = 0;
let endOfOperation = false;

// Used for chain evaluation
// Becomes true after the first operator is chosen,
// and, with each subsequent operator, will evaluate
// the current operation in a chain
let inOperation = false;

// Maximum display size
const MAX_DISPLAY = 12;

// Document elements
let display = document.querySelector(".calculator-display-text");


// Easy retrieval of input
let floatDisplayText = () => {
    return parseFloat(display.textContent);
};


// Update the display with each button press
// If an operator was just selected, clear the display
// If pressed immediately after equals(), then clear
// If adding a decimal point, only add if there isn't already one
function updateDisplay(num) {

    if (endOfOperation) clearOperations();

    if (!waitingForOperator) {
        console.log("Operator selected, clearing display");
        operand = floatDisplayText();
        console.log("Storing operand: " + operand);
        currentCalculation = operand;
        display.textContent = "";
        waitingForOperator = true;
    }

    if (display.textContent.length === MAX_DISPLAY) {
        console.log("Maximum display reached");
        return;
    }

    if (num === '.' && display.textContent.includes('.')) {
        console.log("Decimal point already in number");
        return;
    }

    console.log("Button " + num +  " clicked");
    display.textContent += num;
}


// Backspace function
function backspace() {
    console.log("Backspacing");
    display.textContent = display.textContent.substring(0, display.textContent.length - 1);
}


// Set the operator of the current operation
// If an operation has started, then evaluate the current operation
function setOperator(o) {

    if (inOperation && operand != null) {
        console.log("Chain operation detected, evaluating");
        operand = floatDisplayText();
        operate();
    }

    endOfOperation = false;             // If endOfOperation is true, set it to false

    console.log("Operator set to " + o);
    waitingForOperator = false;
    inOperation = true;
    currentOperator = o;
}


// Evaluate the current operation
function operate() {
    if (currentOperator === null) {
        console.log("Error: no operator");
        return;
    }

    console.log("Operand: " + operand)

    console.log(`Beginning operation: ${currentCalculation} ${currentOperator} ${operand}`);
    switch (currentOperator) {
        case '+':
            currentCalculation += operand;
            break;
        case '-':
            currentCalculation -= operand;
            break;
        case '*':
            currentCalculation *= operand;
            break;
        case '/':

            // Check for dividing by zero
            if (operand === 0) {
                console.log("Error: divide by zero");
                return;
            }

            currentCalculation /= operand;
            break;
    }

    display.textContent = String(currentCalculation).substring(0, MAX_DISPLAY);
    operand = null;
}


// Function for the operate button
function equals() {
    operand = floatDisplayText();
    operate();
    endOfOperation = true;
}


// Clear the display and reset operation variables
function clearOperations() {
    currentOperator = null;
    waitingForOperator = true;
    currentCalculation = 0;
    operand = 0;
    display.textContent = "";
    inOperation = false;
    endOfOperation = false;
    console.log("Operations reset");
}
