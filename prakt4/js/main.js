// Спільний прототип для демонстрації прототипного наслідування
const BasePrototype = {
    getInfo: function() {
        console.log(
            "Об'єкт: " + this.name +
            " | Тип: " + this.type
        );
    },

    viewList: function(list, listTitle) {
        console.log("--- " + listTitle + " (" + this.name + ") ---");
        if (list.length === 0) {
            console.log("  Список поки порожній.");
        } else {
            for (let i = 0; i < list.length; i++) {
                console.log("  " + (i + 1) + ". " + list[i].toString());
            }
        }
    }
};

// 1. Клас (конструктор) Product: назва, ціна, категорія
function Product(name, price, category) {
    this.name = name;
    this.price = price;
    this.category = category;
    this.type = "Товар";
}

Product.prototype = Object.create(BasePrototype);
Product.prototype.constructor = Product;

Product.prototype.toString = function() {
    return this.name + " [" + this.category + "] — " + this.price + " грн";
};

// 2. Клас (конструктор) Order: список товарів, загальна сума, метод додавання товару
function Order(orderId) {
    this.orderId = orderId;
    this.name = "Замовлення #" + orderId;
    this.type = "Замовлення";
    this.products = [];
    this.totalPrice = 0;
}

Order.prototype = Object.create(BasePrototype);
Order.prototype.constructor = Order;

Order.prototype.addProduct = function(product) {
    this.products.push(product);
    this.totalPrice += product.price;
    console.log("Товар \"" + product.name + "\" додано до " + this.name + ".");
};

Order.prototype.addProductsGroup = function(productsArray) {
    for (let i = 0; i < productsArray.length; i++) {
        this.addProduct(productsArray[i]);
    }
};

Order.prototype.showProducts = function() {
    this.viewList(this.products, "Товари у " + this.name);
    console.log("  Загальна сума: " + this.totalPrice + " грн");
};

Order.prototype.toString = function() {
    return this.name + " | Товарів: " + this.products.length + " | Сума: " + this.totalPrice + " грн";
};

// 3. Клас (конструктор) Customer: ім'я, список замовлень, метод перегляду замовлень
function Customer(name) {
    this.name = name;
    this.type = "Клієнт";
    this.orders = [];
}

Customer.prototype = Object.create(BasePrototype);
Customer.prototype.constructor = Customer;

Customer.prototype.placeOrder = function(order) {
    this.orders.push(order);
    console.log("Клієнт " + this.name + " оформив " + order.name + ".");
};

Customer.prototype.viewOrders = function() {
    this.viewList(this.orders, "Замовлення клієнта");
};

// ========== ТЕСТУВАННЯ СИСТЕМИ ==========
console.log("========== ЗАПУСК ОНЛАЙН-МАГАЗИНУ ==========");

// Створюємо товари
const laptop = new Product("Ноутбук Lenovo", 32000, "Електроніка");
const mouse = new Product("Мишка Logitech", 1200, "Аксесуари");
const book = new Product("Книга JS для початківців", 650, "Книги");
const allProducts = [laptop, mouse, book];

// Створюємо клієнтів
const customer1 = new Customer("Олександр");
const customer2 = new Customer("Марія");

// Створюємо замовлення та додаємо товари
const order1 = new Order(101);
order1.addProductsGroup([laptop, mouse]);

const order2 = new Order(102);
order2.addProduct(book);

// Оформлюємо замовлення клієнтам
customer1.placeOrder(order1);
customer2.placeOrder(order2);

console.log("\n--- Перевірка успадкованих методів ---");
laptop.getInfo();
order1.getInfo();
customer1.getInfo();

console.log("\n--- Деталі замовлень ---");
order1.showProducts();
order2.showProducts();

console.log("\n--- Перегляд замовлень клієнтів ---");
customer1.viewOrders();
customer2.viewOrders();

console.log("\n--- Перевірка прототипного наслідування ---");
console.log(
    "Прототип Product наслідує BasePrototype:",
    Object.getPrototypeOf(Product.prototype) === BasePrototype
);
console.log(
    "Прототип Order наслідує BasePrototype:",
    Object.getPrototypeOf(Order.prototype) === BasePrototype
);
console.log(
    "Прототип Customer наслідує BasePrototype:",
    Object.getPrototypeOf(Customer.prototype) === BasePrototype
);

// Додаткова функція для створення замовлення з клавіатури (аналог addStudentFromKeyboard)
function createOrderFromKeyboard() {
    let customerName = prompt("Введіть ім'я клієнта:");

    if (customerName === null || customerName === "") {
        alert("Введення скасовано або ім'я порожнє.");
        return;
    }

    let newCustomer = new Customer(customerName);
    let newOrder = new Order(Math.floor(Math.random() * 900) + 100);

    let menuText = "Оберіть номер товару для додавання у замовлення:\n";
    for (let i = 0; i < allProducts.length; i++) {
        menuText += (i + 1) + " — " + allProducts[i].toString() + "\n";
    }
    menuText += "0 — Завершити вибір";

    let isChoosing = true;
    while (isChoosing) {
        let choice = prompt(menuText);

        if (choice === "0" || choice === null) {
            isChoosing = false;
        } else {
            let selectedProduct = null;
            for (let i = 0; i < allProducts.length; i++) {
                if (choice === String(i + 1)) {
                    selectedProduct = allProducts[i];
                }
            }

            if (selectedProduct !== null) {
                newOrder.addProduct(selectedProduct);
                alert("Додано: " + selectedProduct.name);
            } else {
                alert("Невірний номер. Введіть число від 1 до " + allProducts.length + " або 0.");
            }
        }
    }

    newCustomer.placeOrder(newOrder);
    console.log("\n========== ОНОВЛЕНІ ДАНІ ПІСЛЯ ВВОДУ ==========");
    newCustomer.viewOrders();
    newOrder.showProducts();
}