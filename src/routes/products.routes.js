const router = require("express").Router();
const Product = require("../models/Product");

// GET all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ productId: 1 }).lean();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET one product
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findOne({ productId: Number(req.params.id) });
    if (!product) return res.status(404).json({ message: "Not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE product
router.post("/", async (req, res) => {
  try {
    const { productName, categoryId, cost, price } = req.body;

    const last = await Product.findOne().sort({ productId: -1 });
    const newId = last ? last.productId + 1 : 1;

    const product = await Product.create({
      productId: newId,
      productName,
      categoryId,
      cost,
      price,
      isActive: true
    });

    res.status(201).json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// UPDATE product
router.put("/:id", async (req, res) => {
  try {
    const updated = await Product.findOneAndUpdate(
      { productId: Number(req.params.id) },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE product (soft delete)
router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findOneAndUpdate(
      { productId: Number(req.params.id) },
      { isActive: false },
      { new: true }
    );
    res.json(product);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
