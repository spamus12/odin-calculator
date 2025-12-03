
// Operation variables
let currentOperator = null;
let waitingForOperator = true;
let currentCalculation = 0;
let operand = 0;

// Maximum display size
const MAX_DISPLAY = 12;


// Document elements
let display = document.querySelector(".calculator-display-text");
let overflow = document.querySelector(".overflow-text");


// Update the display with each button press
// If an operator was just selected, clear the display
function updateDisplay(num) {
    if (!waitingForOperator) {
        console.log("Operator selected, clearing display");
        operand = parseFloat(display.textContent);
        console.log("Storing operand: " + operand);
        currentCalculation = operand;
        display.textContent = "";
        waitingForOperator = true;
    }
    if (display.textContent.length === MAX_DISPLAY) {
        console.log("Maximum display reached");
        return;
    }
    console.log("Button " + num +  " clicked");
    display.textContent += num;
}


// Set the operator of the current operation
function setOperator(o) {
    console.log("Operator set to " + o);
    waitingForOperator = false;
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
    
    // Check if display overflow
    if (String(currentCalculation).length > MAX_DISPLAY) displayOverflow();
}


// Function for the operate button
function equals() {
    operand = parseFloat(display.textContent);
    operate();
}


// Show if evaluated display has too many digits
function displayOverflow() {
    console.log("Display overflow");
    overflow.style.color = "white";
}


// Clear the display and reset operation variables
function clearOperations() {
    currentOperator = null;
    waitingForOperator = true;
    currentCalculation = 0;
    operand = 0;
    display.textContent = "";
    console.log("Operations reset");
}
