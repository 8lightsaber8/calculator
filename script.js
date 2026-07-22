'use strict';

const display = document.querySelector('.display');
const calculator = document.querySelector('.calculator');
const keyClear = document.querySelector('.clear-operator');
const KeyDelete = document.querySelector('.delete-btn');

let currentNumber = '';
let previousNumber = '';
let operator = null;
let isResultShown = false;

// Functions
function updateDisplay(result = undefined) {
  let text = previousNumber;

  if (operator !== null) {
    text += ` ${operator} `;
  }

  text += currentNumber;

  if (text === '') {
    text = '0';
  }
  if (result !== undefined) {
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
  if (previousNumber && currentNumber) {
    calculate();
    operator = operatorValue;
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
  if (previousNumber === '') {
    alert('Enter all numbers');
    return false;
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

function handleClick(event) {
  let button = event.target;
  if (!button.dataset.value && !button.dataset.action && !button.dataset.equals) return;
  if (button.dataset.value !== undefined) {
    addNumber(button.dataset.value);
  } else if (button.dataset.action !== undefined) {
    chooseOperator(button.dataset.action);
  } else {
    calculate();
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
    if (currentNumber === '') currentNumber = '0';
    updateDisplay();
  }
}

//Events
calculator.addEventListener('click', handleClick);
keyClear.addEventListener('click', clearAll);
KeyDelete.addEventListener('click', deleteLastElem);
