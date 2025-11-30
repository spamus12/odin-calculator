

// Two constantly mutating variables to keep track of numbers
let leftNumber = null;
let rightNumber = null;

// Document elements
let display = document.querySelector(".calculator-display-text");


// Update the display with each button press
function updateDisplay(num) {
    console.log("Button " + num +  " clicked");
    display.textContent += num;
}
