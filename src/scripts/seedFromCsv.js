require("dotenv").config();
const path = require("path");
const csv = require("csvtojson");
const connectDB = require("../config/db");

const Region = require("../models/Region");
const User = require("../models/User");
const Category = require("../models/Category");
const Product = require("../models/Product");
const Order = require("../models/Order");
const OrderItem = require("../models/OrderItem");
const Payment = require("../models/Payment");

async function load(file) {
  return csv().fromFile(file);
}

async function main() {
  await connectDB(process.env.MONGO_URI);

  const base = path.resolve(__dirname, "../../ecommerce_bi_dataset_2000");

  const regions = await load(path.join(base, "regions.csv"));
  const users = await load(path.join(base, "users.csv"));
  const categories = await load(path.join(base, "categories.csv"));
  const products = await load(path.join(base, "products.csv"));
  const orders = await load(path.join(base, "orders.csv"));
  const items = await load(path.join(base, "order_items.csv"));
  const payments = await load(path.join(base, "payments.csv"));

  // Clean existing
  await Promise.all([
    Region.deleteMany({}),
    User.deleteMany({}),
    Category.deleteMany({}),
    Product.deleteMany({}),
    Order.deleteMany({}),
    OrderItem.deleteMany({}),
    Payment.deleteMany({})
  ]);

  // Insert (map CSV columns -> model fields)
  await Region.insertMany(regions.map(r => ({
    regionId: Number(r.region_id),
    regionName: r.region_name
  })));

  await User.insertMany(users.map(u => ({
    userId: Number(u.user_id),
    firstName: u.first_name,
    lastName: u.last_name,
    email: u.email,
    regionId: Number(u.region_id),
    createdAtDate: u.created_at
  })));

  await Category.insertMany(categories.map(c => ({
    categoryId: Number(c.category_id),
    categoryName: c.category_name
  })));

  await Product.insertMany(products.map(p => ({
    productId: Number(p.product_id),
    productName: p.product_name,
    categoryId: Number(p.category_id),
    cost: Number(p.cost),
    price: Number(p.price),
    isActive: p.is_active === "True" || p.is_active === "true" || p.is_active === "1"
  })));

  await Order.insertMany(orders.map(o => ({
    orderId: Number(o.order_id),
    userId: Number(o.user_id),
    orderDate: o.order_date,
    status: o.status,
    subtotal: Number(o.subtotal),
    shippingFee: Number(o.shipping_fee),
    discount: Number(o.discount),
    totalAmount: Number(o.total_amount)
  })));

  await OrderItem.insertMany(items.map(i => ({
    orderItemId: Number(i.order_item_id),
    orderId: Number(i.order_id),
    productId: Number(i.product_id),
    quantity: Number(i.quantity),
    unitPrice: Number(i.unit_price),
    unitCost: Number(i.unit_cost),
    lineRevenue: Number(i.line_revenue),
    lineProfit: Number(i.line_profit)
  })));

  await Payment.insertMany(payments.map(p => ({
    paymentId: Number(p.payment_id),
    orderId: Number(p.order_id),
    paymentDate: p.payment_date,
    paymentMethod: p.payment_method,
    amount: Number(p.amount),
    paymentStatus: p.payment_status
  })));

  console.log("✅ Seed completed successfully");
  process.exit(0);
}

main().catch(err => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
