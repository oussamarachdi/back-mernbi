const router = require("express").Router();
const Category = require("../models/Category");

// GET all
router.get("/", async (req, res) => {
  const data = await Category.find().sort({ categoryId: 1 });
  res.json(data);
});

// CREATE
router.post("/", async (req, res) => {
  const { categoryName } = req.body;
  const last = await Category.findOne().sort({ categoryId: -1 });
  const newId = last ? last.categoryId + 1 : 1;

  const cat = await Category.create({
    categoryId: newId,
    categoryName
  });

  res.status(201).json(cat);
});

// UPDATE
router.put("/:id", async (req, res) => {
  const cat = await Category.findOneAndUpdate(
    { categoryId: Number(req.params.id) },
    req.body,
    { new: true }
  );
  res.json(cat);
});

// DELETE
router.delete("/:id", async (req, res) => {
  await Category.findOneAndDelete({ categoryId: Number(req.params.id) });
  res.json({ message: "Deleted" });
});

module.exports = router;
