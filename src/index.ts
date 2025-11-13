// =======================
// Тема: Розробка базових компонентів інтернет-магазину
// Використання Generic типів у TypeScript
// =======================

// ====== БАЗОВІ ТИПИ ТОВАРІВ ======

type BaseProduct = {
  id: number;
  name: string;
  price: number;
  description?: string;
  inStock: boolean;
};

type Electronics = BaseProduct & {
  category: "electronics";
  brand: string;
  warrantyMonths: number;
};

type Clothing = BaseProduct & {
  category: "clothing";
  size: "S" | "M" | "L" | "XL";
  material: string;
};

type Book = BaseProduct & {
  category: "book";
  author: string;
  pages: number;
};

// ====== ФУНКЦІЇ ПОШУКУ ТА ФІЛЬТРАЦІЇ ======

const findProduct = <T extends BaseProduct>(
  products: T[],
  id: number
): T | undefined => {
  if (!Array.isArray(products)) throw new Error("Products must be an array");
  return products.find((p) => p.id === id);
};

const filterByPrice = <T extends BaseProduct>(
  products: T[],
  maxPrice: number
): T[] => {
  if (maxPrice < 0) throw new Error("Price must be non-negative");
  return products.filter((p) => p.price <= maxPrice);
};

type CartItem<T> = {
  product: T;
  quantity: number;
};

const addToCart = <T extends BaseProduct>(
  cart: CartItem<T>[],
  product: T,
  quantity: number
): CartItem<T>[] => {
  if (quantity <= 0) throw new Error("Quantity must be positive");

  const existing = cart.find((item) => item.product.id === product.id);
  if (existing) {
    return cart.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + quantity }
        : item
    );
  }

  return [...cart, { product, quantity }];
};

const calculateTotal = <T extends BaseProduct>(cart: CartItem<T>[]): number => {
  return cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
};

const electronics: Electronics[] = [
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

const clothing: Clothing[] = [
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

const books: Book[] = [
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

const foundPhone = findProduct(electronics, 1);
console.log("Знайдений товар:", foundPhone);

const cheapClothes = filterByPrice(clothing, 1000);
console.log("Одяг дешевше 1000 грн:", cheapClothes);

let cart: CartItem<BaseProduct>[] = [];
if (foundPhone) cart = addToCart(cart, foundPhone, 1);
cart = addToCart(cart, books[0], 2);
cart = addToCart(cart, clothing[0], 1);

console.log("Кошик:", cart);
console.log("Загальна вартість:", calculateTotal(cart), "грн");
