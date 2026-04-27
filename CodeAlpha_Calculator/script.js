const display = document.querySelector('h2');
const buttons = document.querySelectorAll('button');
const clearBtn = document.querySelector('.clear');

let initialValue = 0;
let operatorValue = '';
let nextValue = false;

function sendNumberValue(number) {
    if (nextValue) {
        display.textContent = number;
        nextValue = false;
    }
    else {
        const displayValue = display.textContent;
        display.textContent = displayValue === '0' ? number : displayValue + number;
    }
}
function addDecimal() {
    if (nextValue) return;
    if (!display.textContent.includes(".")) {
        display.textContent = `${display.textContent}.`;
    }
}

const calculate = {
    "/": (firstNumber, secondNumber) => firstNumber / secondNumber,

    "*": (firstNumber, secondNumber) => firstNumber * secondNumber,

    "+": (firstNumber, secondNumber) => firstNumber + secondNumber,

    "-": (firstNumber, secondNumber) => firstNumber - secondNumber,

    "=": (firstNumber, secondNumber) => secondNumber,
};

function useOperator(operator) {
    const currentValue = Number(display.textContent);
    if (operatorValue && nextValue) {
        operatorValue = operator;
        return;
    }
    if (!initialValue) {
        initialValue = currentValue;
    } else {
        const calculation = calculate[operatorValue](initialValue, currentValue);
        display.textContent = calculation;
        initialValue = calculation;
    }
    nextValue = true;
    operatorValue = operator;
}

buttons.forEach(button => {
    if (button.classList.length === 0) {
        button.addEventListener('click', () => sendNumberValue(button.value));
    }
    else if (button.classList.contains('operator')) {
        button.addEventListener('click', () => useOperator(button.value))
    }
    else if (button.classList.contains('decimal')) {
        button.addEventListener('click', addDecimal)
    }
})

window.addEventListener("keydown", (event) => {
    if (event.key >= 0 && event.key <= 9) {
        sendNumberValue(event.key);
    }

    
    if (event.key === ".") {
        addDecimal();
    }

    if (["+", "-", "*", "/"].includes(event.key)) {
        useOperator(event.key);
    }

    if (event.key === "=" || event.key === "Enter") {
        useOperator("=");
    }

    if (event.key === "Escape" || event.key === "c" || event.key === "C") {
        display.textContent = "0";
        initialValue = 0;
        operatorValue = "";
        nextValue = false;
    }
});

clearBtn.addEventListener('click', () => {
    display.textContent = '0';
    initialValue = 0;
    operatorValue = "";
    nextValue = false;
})