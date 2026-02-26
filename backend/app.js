const express = require("express");
const cors = require("cors");
const { nanoid } = require("nanoid");

const app = express();
const port = 3001;

let products = [
  {
    id: nanoid(6),
    name: "Смартфон Apple",
    category: "Смартфоны",
    description: "128GB, черный",
    price: 89990,
    stock: 15,
  },
  {
    id: nanoid(6),
    name: "Смартфон Samsung",
    category: "Смартфоны",
    description: "256GB, серый",
    price: 79990,
    stock: 10,
  },
  {
    id: nanoid(6),
    name: "Ноутбук Apple",
    category: "Ноутбуки",
    description: "M2, 8GB, 256GB",
    price: 119990,
    stock: 7,
  },
  {
    id: nanoid(6),
    name: "Ноутбук ASUS",
    category: "Ноутбуки",
    description: '16" RTX 4060',
    price: 149990,
    stock: 3,
  },
  {
    id: nanoid(6),
    name: "Планшет Apple iPad",
    category: "Планшеты",
    description: "128GB Wi-Fi",
    price: 29990,
    stock: 20,
  },
  {
    id: nanoid(6),
    name: "Наушники Logitech",
    category: "Аксессуары",
    description: "Black, шумоподавление",
    price: 34990,
    stock: 12,
  },
  {
    id: nanoid(6),
    name: "Клавиатура DP",
    category: "Аксессуары",
    description: "Bluetooth",
    price: 11990,
    stock: 8,
  },
  {
    id: nanoid(6),
    name: "Монитор BenQ",
    category: "Мониторы",
    description: "1440p, 165Hz",
    price: 32990,
    stock: 5,
  },
  {
    id: nanoid(6),
    name: "Смартфон Google Pixel",
    category: "Смартфоны",
    description: "128GB",
    price: 69990,
    stock: 6,
  },
  {
    id: nanoid(6),
    name: "Мышь AttackShark R6",
    category: "Аксессуары",
    description: "Pro, Black",
    price: 8990,
    stock: 25,
  },
];

app.use(
  cors({
    origin: "http://localhost:3001",
    methods: ["GET", "POST", "PATCH", "DELETE"],
  }),
);
app.use(express.json());

app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.path}`);
  next();
});

app.get("/api/products", (req, res) => {
  res.json(products);
});

app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Товар не найден" });
  }
  res.json(product);
});

app.post("/api/products", (req, res) => {
  const { name, category, description, price, stock } = req.body;

  if (!name || !category || !description || !price || !stock) {
    return res.status(400).json({ error: "Все поля обязательны" });
  }

  const newProduct = {
    id: nanoid(6),
    name: name.trim(),
    category: category.trim(),
    description: description.trim(),
    price: Number(price),
    stock: Number(stock),
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.patch("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Товар не найден" });
  }

  const { name, category, description, price, stock } = req.body;

  if (name) product.name = name.trim();
  if (category) product.category = category.trim();
  if (description) product.description = description.trim();
  if (price) product.price = Number(price);
  if (stock) product.stock = Number(stock);

  res.json(product);
});

app.delete("/api/products/:id", (req, res) => {
  const exists = products.some((p) => p.id === req.params.id);
  if (!exists) {
    return res.status(404).json({ error: "Товар не найден" });
  }

  products = products.filter((p) => p.id !== req.params.id);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`✅ Сервер запущен на http://localhost:${port}`);
});
