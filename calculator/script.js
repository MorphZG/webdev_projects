const state = {
    displayValue: '0',
    firstNumber: 'null',
    nextNumber: null,
    operator: null,
    done: false,
}
const calculate = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    multiply: (a, b) => a * b,
    divide: (a, b) => a / b,
};


const historyDisplay = document.getElementById('display-history')
const resultDisplay = document.getElementById('display-result')
const keypad = document.querySelector(".keypad");
keypad.addEventListener("click", (event) => {

    if (event.target.dataset.type === "operator") {
        state.operator = event.target.dataset.value
        historyDisplay.value = state.operator
    } else {
        state.displayValue = event.target.dataset.value
        resultDisplay.value = state.displayValue
    }


});
