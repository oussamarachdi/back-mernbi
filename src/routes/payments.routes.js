const router = require("express").Router();
const Payment = require("../models/Payment");

router.get("/", async (req, res) => {
  const data = await Payment.find().sort({ paymentDate: -1 }).lean();
  res.json(data);
});

module.exports = router;
