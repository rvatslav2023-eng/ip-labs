console.log("Програма запущена!");

// Завдання 1: Матриця з цифр 1 та 0 розміром n*n
let nMatrix = Number(prompt("Завдання 1. Введіть розмір матриці n (наприклад, 5):"));

if (nMatrix >= 1) {
    console.log("--- Завдання 1: Матриця ---");

    for (let row = 0; row < nMatrix; row++) {
        let line = "";
        for (let col = 0; col < nMatrix; col++) {
            // Якщо сума індексів парна — ставимо 1, інакше — 0
            if ((row + col) % 2 === 0) {
                line += "1 ";
            } else {
                line += "0 ";
            }
        }
        console.log(line.trim());
    }
}

// Завдання 2: Сума геометричної прогресії
let a = Number(prompt("Завдання 2. Введіть перший елемент (a):"));
let r = Number(prompt("Завдання 2. Введіть співвідношення (r):"));
let nSeries = Number(prompt("Завдання 2. Введіть кількість членів ряду (n):"));

if (nSeries >= 1) {
    let sum = 0;
    let text = "";

    for (let i = 0; i < nSeries; i++) {
        let term = a * Math.pow(r, i);
        sum += term;

        if (i === 0) {
            text += term;
        } else {
            text += " + " + term;
        }
    }

    console.log("--- Завдання 2: Ряд ---");
    console.log("Ряд: " + text);
    console.log("Сума S = " + sum);
}

// Завдання 3: Вгадай число (1..20)
let secret = Math.floor(Math.random() * 20) + 1;
let attempts = 0;

console.log("--- Завдання 3: Вгадай число ---");

while (true) {
    let guess = Number(prompt("Вгадайте число від 1 до 20:"));
    attempts++;

    if (guess < secret) {
        alert("Більше!");
    } else if (guess > secret) {
        alert("Менше!");
    } else {
        alert(`Вітаю! Ви вгадали число ${secret} за ${attempts} спроб(и).`);
        console.log(`Вгадано число ${secret} за ${attempts} спроб(и).`);
        break;
    }
}
