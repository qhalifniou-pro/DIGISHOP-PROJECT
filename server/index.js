import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import crypto from "crypto";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const HOST = process.env.HOST || '0.0.0.0';

app.use(cors());
app.use(express.json());

const dataDir = path.join(__dirname, "data");
const productsFile = path.join(dataDir, "products.json");
const ordersFile = path.join(dataDir, "orders.json");

function readJson(file, fallback) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf-8"));
  } catch {
    return fallback;
  }
}

function writeJson(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2), "utf-8");
}

function getProducts() {
  return readJson(productsFile, []);
}

function getOrders() {
  return readJson(ordersFile, []);
}

// Health
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "digishop-api" });
});

// List products
app.get("/api/products", (req, res) => {
  let products = getProducts();
  const { q, category, sort } = req.query;

  if (q) {
    const term = String(q).toLowerCase();
    products = products.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  }

  if (category && category !== "Semua") {
    products = products.filter((p) => p.category === category);
  }

  if (sort === "price-asc") products.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") products.sort((a, b) => b.price - a.price);
  if (sort === "name") products.sort((a, b) => a.name.localeCompare(b.name));

  const categories = ["Semua", ...new Set(getProducts().map((p) => p.category))];
  res.json({ products, categories, total: products.length });
});

// Single product
app.get("/api/products/:id", (req, res) => {
  const product = getProducts().find((p) => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: "Produk tidak ditemukan" });
  res.json(product);
});

// Create order
app.post("/api/orders", (req, res) => {
  const { customer, items, paymentMethod, note } = req.body || {};

  if (!customer || !customer.name || !customer.email || !customer.whatsapp) {
    return res.status(400).json({ error: "Data pelanggan (nama, email, WhatsApp) wajib diisi" });
  }

  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: "Keranjang kosong" });
  }

  const products = getProducts();
  const orderItems = [];
  for (const item of items) {
    const product = products.find((p) => p.id === item.productId);
    if (!product) {
      return res.status(400).json({ error: `Produk tidak ditemukan: ${item.productId}` });
    }
    const qty = Math.max(1, Number(item.qty) || 1);
    orderItems.push({
      productId: product.id,
      name: product.name,
      price: product.price,
      qty,
      subtotal: product.price * qty,
    });
  }

  const total = orderItems.reduce((sum, it) => sum + it.subtotal, 0);
  const order = {
    id: "ORD-" + Date.now().toString(36).toUpperCase() + "-" + crypto.randomBytes(2).toString("hex").toUpperCase(),
    createdAt: new Date().toISOString(),
    status: "pending",
    customer: {
      name: String(customer.name).slice(0, 100),
      email: String(customer.email).slice(0, 120),
      whatsapp: String(customer.whatsapp).slice(0, 30),
    },
    items: orderItems,
    total,
    paymentMethod: paymentMethod || "Transfer Bank",
    note: note ? String(note).slice(0, 500) : "",
  };

  const orders = getOrders();
  orders.push(order);
  writeJson(ordersFile, orders);

  res.status(201).json({ message: "Pesanan berhasil dibuat", order });
});

// List orders (simple, for demo/admin)
app.get("/api/orders", (_req, res) => {
  const orders = getOrders().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json({ orders, total: orders.length });
});

// Get single order
app.get("/api/orders/:id", (req, res) => {
  const order = getOrders().find((o) => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: "Pesanan tidak ditemukan" });
  res.json(order);
});

// Serve built client in production
const clientDist = path.join(__dirname, "..", "client", "dist");
if (fs.existsSync(clientDist)) {
  app.use(express.static(clientDist));
  app.get("*", (req, res) => {
    if (req.path.startsWith("/api")) return res.status(404).json({ error: "Not found" });
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

app.listen(PORT, HOST, () => {
  console.log(`Digishop API running on http://${HOST}:${PORT}`);
});
