// Завдання 1: Функція findMax(a, b)
function findMax(a, b) {
    return a > b ? a : b;
}

// Завдання 2: Функціональний вираз subtract(a, b)
const subtract = function (a, b) {
    return a - b;
};

// Завдання 3: Стрілкова функція sqrt(n)
const sqrt = (n) => Math.sqrt(n);

// Завдання 4: Рекурсивна функція geometricProgression(n, a, r)
function geometricProgression(n, a, r) {
    if (n <= 0) return 0;
    if (n === 1) return a;
    return a * Math.pow(r, n - 1) + geometricProgression(n - 1, a, r);
}

// Завдання 5: Функція-замикання createDivider(divisor)
function createDivider(divisor) {
    return function (number) {
        return number / divisor;
    };
}

// Завдання 6*: Функція processSet(set, callback)
function processSet(set, callback) {
    set.forEach((element) => {
        callback(element);
    });
}

// Перевірка результатів:
console.log("Завдання 1 (максимум з 10 та 25):", findMax(10, 25));
console.log("Завдання 2 (10 - 3):", subtract(10, 3));
console.log("Завдання 3 (квадратний корінь з 16):", sqrt(16));
console.log("Завдання 4 (геометрична прогресія n=4, a=2, r=3):", geometricProgression(4, 2, 3));

const divideBy2 = createDivider(2);
console.log("Завдання 5 (замикання /2 для 10):", divideBy2(10));

const mySet = new Set([10, 20, 30]);
console.log("Завдання 6* (елементи Set):");
processSet(mySet, (item) => {
    console.log("Елемент:", item + 5);
});