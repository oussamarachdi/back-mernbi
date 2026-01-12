const router = require("express").Router();
const Order = require("../models/Order");
const OrderItem = require("../models/OrderItem");
const Payment = require("../models/Payment");
const Product = require("../models/Product");

// GET all orders
router.get("/", async (req, res) => {
  const data = await Order.find().sort({ orderId: -1 }).lean();
  res.json(data);
});

// GET all order items
router.get("/items", async (req, res) => {
  const data = await OrderItem.find().lean();
  res.json(data);
});

// CREATE ORDER (REAL SALE)
router.post("/", async (req, res) => {
  try {
    const { userId, items, paymentMethod } = req.body;

    if (!userId || !items || !items.length) {
      return res.status(400).json({ message: "Invalid payload" });
    }

    // Generate new orderId
    const last = await Order.findOne().sort({ orderId: -1 });
    const newOrderId = last ? last.orderId + 1 : 1;

    let subtotal = 0;
    let totalProfit = 0;

    const orderItemsDocs = [];

    for (let it of items) {
      const product = await Product.findOne({ productId: it.productId });
      if (!product) throw new Error("Product not found " + it.productId);

      const lineRevenue = product.price * it.quantity;
      const lineProfit = (product.price - product.cost) * it.quantity;

      subtotal += lineRevenue;
      totalProfit += lineProfit;

      orderItemsDocs.push({
        orderItemId: Date.now() + Math.floor(Math.random() * 1000),
        orderId: newOrderId,
        productId: product.productId,
        quantity: it.quantity,
        unitPrice: product.price,
        unitCost: product.cost,
        lineRevenue,
        lineProfit
      });
    }

    const shippingFee = subtotal > 150 ? 0 : 7;
    const discount = 0;
    const totalAmount = subtotal + shippingFee - discount;

    const today = new Date().toISOString().slice(0, 10);

    const order = await Order.create({
      orderId: newOrderId,
      userId,
      orderDate: today,
      status: "PAID",
      subtotal,
      shippingFee,
      discount,
      totalAmount
    });

    await OrderItem.insertMany(orderItemsDocs);

    await Payment.create({
      paymentId: Date.now(),
      orderId: newOrderId,
      paymentDate: today,
      paymentMethod,
      amount: totalAmount,
      paymentStatus: "SUCCESS"
    });

    res.status(201).json({
      message: "Order created",
      order,
      items: orderItemsDocs
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE order
router.delete("/:id", async (req, res) => {
  const orderId = Number(req.params.id);
  await Order.deleteOne({ orderId });
  await OrderItem.deleteMany({ orderId });
  await Payment.deleteMany({ orderId });
  res.json({ message: "Order deleted" });
});

module.exports = router;
