'use strict';

const display = document.querySelector('.display');
const calculator = document.querySelector('.calculator');
const keyClear = document.querySelector('.clear-operator');
const KeyDelete = document.querySelector('.delete-btn');

let currentNumber = '';
let previousNumber = '';
let operator = null;

const keyboardMap = {
  0: document.querySelector('[data-value="0"]'),
  1: document.querySelector('[data-value="1"]'),
  2: document.querySelector('[data-value="2"]'),
  3: document.querySelector('[data-value="3"]'),
  4: document.querySelector('[data-value="4"]'),
  5: document.querySelector('[data-value="5"]'),
  6: document.querySelector('[data-value="6"]'),
  7: document.querySelector('[data-value="7"]'),
  8: document.querySelector('[data-value="8"]'),
  9: document.querySelector('[data-value="9"]'),
  '.': document.querySelector('[data-value="."]'),

  '+': document.querySelector(`[data-action="+"]`),
  '-': document.querySelector(`[data-action="-"]`),
  '/': document.querySelector(`[data-action="/"]`),
  '*': document.querySelector(`[data-action="x"]`),
  '%': document.querySelector(`[data-action="%"]`),
};

// Functions
function updateDisplay(result = null) {
  let text = previousNumber;

  if (operator !== null) {
    text += ` ${operator} `;
  }

  text += currentNumber;

  if (text === '') {
    text = '0';
  }
  if (result !== null) {
    text += ` = ${result.toString()}`;
  }

  display.textContent = text;
}

function addNumber(num) {
  if (currentNumber.includes('.') && num === '.') {
    alert('You can use only one "." in every number');
    return;
  }

  currentNumber += num;
  updateDisplay();
}

function chooseOperator(operatorValue) {
  if (previousNumber && currentNumber === '') {
    operator = operatorValue;
    updateDisplay();
    return;
  }
  if (previousNumber && currentNumber) {
    calculate();
    operator = operatorValue;
    updateDisplay();
    return;
  }

  operator = operatorValue;
  updateDisplay();

  if (previousNumber) currentNumber = '';
  else {
    previousNumber = currentNumber;
    currentNumber = '';
  }
}

function calculate() {
  if (previousNumber === '' || currentNumber === '' || operator === null) {
    alert('Enter all numbers');
    return;
  }

  let result;
  switch (operator) {
    case '+':
      result = +previousNumber + +currentNumber;
      break;

    case '-':
      result = +previousNumber - +currentNumber;
      break;

    case 'x':
      result = +previousNumber * +currentNumber;
      break;

    case '/':
      if (+currentNumber === 0) {
        alert('you cant divide by zero');
        result = 0;
        break;
      }
      result = +previousNumber / +currentNumber;
      break;

    case '%':
      result = +previousNumber % +currentNumber;
      break;
  }

  updateDisplay(result);
  prepareNextCalculation(result);
}

function prepareNextCalculation(result) {
  previousNumber = result;
  currentNumber = '';
  operator = null;
}

function processButton(button) {
  if (button.dataset.value !== undefined) {
    addNumber(button.dataset.value);
  } else if (button.dataset.action !== undefined) {
    chooseOperator(button.dataset.action);
  } else {
    calculate();
  }
}

function handleClick(event) {
  const button = event.target;
  if (!button.dataset.value && !button.dataset.action && !button.dataset.equals) return;
  processButton(button);
}

function handleKeyDown(event) {
  const key = event.key;
  if ('.0123456789'.includes(key)) {
    let pressedBtn = keyboardMap[key];
    processButton(pressedBtn);
    return;
  } else if ('-+%*/'.includes(key)) {
    let pressedBtn = keyboardMap[key];
    processButton(pressedBtn);
    return;
  } else if (key === 'Backspace') {
    deleteLastElem();
    return;
  } else if (key === 'Enter') {
    calculate();
    return;
  } else if (key === 'Escape') {
    clearAll();
    return;
  }
}

function clearAll() {
  previousNumber = '';
  currentNumber = '';
  operator = null;
  updateDisplay();
}

function deleteLastElem() {
  if (operator !== null && currentNumber === '') return;
  if (currentNumber === '' && previousNumber !== '') {
    previousNumber = previousNumber.toString().slice(0, -1);
    updateDisplay();
    return;
  } else {
    currentNumber = currentNumber.slice(0, -1);
    if (currentNumber === '') {
      currentNumber = currentNumber.slice(0, -1);
    }
    updateDisplay();
  }
}

//Events
document.addEventListener('keydown', handleKeyDown);
calculator.addEventListener('click', handleClick);
keyClear.addEventListener('click', clearAll);
KeyDelete.addEventListener('click', deleteLastElem);
