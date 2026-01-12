const router = require("express").Router();
const User = require("../models/User");

// GET all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find().sort({ userId: 1 }).lean();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET one user
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findOne({ userId: Number(req.params.id) });
    if (!user) return res.status(404).json({ message: "Not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CREATE user
router.post("/", async (req, res) => {
  try {
    const { firstName, lastName, email, regionId } = req.body;

    const last = await User.findOne().sort({ userId: -1 });
    const newId = last ? last.userId + 1 : 1;

    const user = await User.create({
      userId: newId,
      firstName,
      lastName,
      email,
      regionId,
      createdAtDate: new Date().toISOString().slice(0, 10)
    });

    res.status(201).json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// UPDATE user
router.put("/:id", async (req, res) => {
  try {
    const updated = await User.findOneAndUpdate(
      { userId: Number(req.params.id) },
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE user
router.delete("/:id", async (req, res) => {
  try {
    await User.findOneAndDelete({ userId: Number(req.params.id) });
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
