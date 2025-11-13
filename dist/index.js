"use strict";
// =======================
// Тема: Розробка базових компонентів інтернет-магазину
// Використання Generic типів у TypeScript
// =======================
// ====== КРОК 2. ФУНКЦІЇ ПОШУКУ ТА ФІЛЬТРАЦІЇ ======
/**

 * @param products
 * @param id
 */
const findProduct = (products, id) => {
    if (!Array.isArray(products))
        throw new Error("Products must be an array");
    return products.find((p) => p.id === id);
};
/**
 * Фільтрація товарів за максимальною ціною
 * @param products - масив товарів
 * @param maxPrice - максимальна ціна
 */
const filterByPrice = (products, maxPrice) => {
    if (maxPrice < 0)
        throw new Error("Price must be non-negative");
    return products.filter((p) => p.price <= maxPrice);
};
/**
 * Додавання товару в кошик
 * @param cart - поточний кошик
 * @param product - товар
 * @param quantity - кількість
 */
const addToCart = (cart, product, quantity) => {
    if (quantity <= 0)
        throw new Error("Quantity must be positive");
    const existing = cart.find((item) => item.product.id === product.id);
    if (existing) {
        // Якщо товар вже є — оновити кількість
        return cart.map((item) => item.product.id === product.id
            ? Object.assign(Object.assign({}, item), { quantity: item.quantity + quantity }) : item);
    }
    // Додати новий товар
    return [...cart, { product, quantity }];
};
/**
 * Обчислення загальної вартості кошика
 */
const calculateTotal = (cart) => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
};
// ====== КРОК 4. ТЕСТОВІ ДАНІ ТА ДЕМОНСТРАЦІЯ ======
// Приклади товарів
const electronics = [
    {
        id: 1,
        name: "Смартфон",
        price: 12000,
        description: "Сучасний телефон з камерою 108 Мп",
        inStock: true,
        category: "electronics",
        brand: "Samsung",
        warrantyMonths: 24,
    },
    {
        id: 2,
        name: "Ноутбук",
        price: 30000,
        inStock: true,
        category: "electronics",
        brand: "ASUS",
        warrantyMonths: 36,
    },
];
const clothing = [
    {
        id: 3,
        name: "Куртка зимова",
        price: 4500,
        inStock: true,
        category: "clothing",
        size: "L",
        material: "Polyester",
    },
    {
        id: 4,
        name: "Футболка",
        price: 800,
        inStock: true,
        category: "clothing",
        size: "M",
        material: "Cotton",
    },
];
const books = [
    {
        id: 5,
        name: "Clean Code",
        price: 950,
        inStock: true,
        category: "book",
        author: "Robert C. Martin",
        pages: 464,
    },
];
// ====== ДЕМОНСТРАЦІЯ РОБОТИ ======
console.log("=== DEMO ===");
// Знаходимо товар
const foundPhone = findProduct(electronics, 1);
console.log("Знайдений товар:", foundPhone);
// Фільтрація за ціною
const cheapClothes = filterByPrice(clothing, 1000);
console.log("Одяг дешевше 1000 грн:", cheapClothes);
// Кошик
let cart = [];
if (foundPhone)
    cart = addToCart(cart, foundPhone, 1);
cart = addToCart(cart, books[0], 2);
cart = addToCart(cart, clothing[0], 1);
console.log("Кошик:", cart);
console.log("Загальна вартість:", calculateTotal(cart), "грн");
