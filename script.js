
let display = document.getElementById("display");

let currentNumber = "0";
let previousNumber = null;
let operator = null;
let shouldReset = false;

// تحديث شاشة الآلة الحاسبة
function updateDisplay() {
    display.textContent = currentNumber;
}

// إدخال الأرقام
function addNumber(number) {

    if (currentNumber === "خطأ") {
        clearDisplay();
    }

    if (shouldReset) {
        currentNumber = "0";
        shouldReset = false;
    }

    if (number === "." && currentNumber.includes(".")) {
        return;
    }

    if (currentNumber === "0" && number !== ".") {
        currentNumber = number;
    } else {
        currentNumber += number;
    }

    updateDisplay();
}

// اختيار العملية الحسابية
function chooseOperator(op) {

    if (currentNumber === "خطأ") return;

    if (operator !== null && !shouldReset) {
        calculate();
    }

    previousNumber = parseFloat(currentNumber);
    operator = op;
    shouldReset = true;
}

// تنفيذ العمليات الحسابية
function calculate() {

    if (operator === null || previousNumber === null) {
        return;
    }

    let secondNumber = parseFloat(currentNumber);
    let result;

    switch (operator) {

        case "+":
            result = previousNumber + secondNumber;
            break;

        case "-":
            result = previousNumber - secondNumber;
            break;

        case "*":
            result = previousNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentNumber = "خطأ";
                updateDisplay();
                clearCalculation();
                shouldReset = true;
                return;
            }

            result = previousNumber / secondNumber;
            break;
    }

    currentNumber = String(Number(result.toPrecision(12)));

    clearCalculation();
    shouldReset = true;

    updateDisplay();
}

// مسح العمليات السابقة
function clearCalculation() {
    previousNumber = null;
    operator = null;
}

// مسح الشاشة
function clearDisplay() {

    currentNumber = "0";
    clearCalculation();
    shouldReset = false;

    updateDisplay();
}

// حذف آخر رقم
function deleteNumber() {

    if (shouldReset || currentNumber === "خطأ") {
        return;
    }

    if (currentNumber.length > 1) {
        currentNumber = currentNumber.slice(0, -1);
    } else {
        currentNumber = "0";
    }

    updateDisplay();
}

// حساب النسبة المئوية
function percentage() {

    if (currentNumber === "خطأ") return;

    currentNumber = String(parseFloat(currentNumber) / 100);

    updateDisplay();
}

// اختصارات لوحة المفاتيح
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if ("0123456789.".includes(key)) {
        addNumber(key);
    }

    else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

    else if (key === "Backspace") {
        event.preventDefault();
        deleteNumber();
    }

});

// عرض الرقم صفر عند فتح الآلة الحاسبة
updateDisplay();
