require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const usersRoutes = require("./routes/users.routes");
const productsRoutes = require("./routes/products.routes");
const ordersRoutes = require("./routes/orders.routes");
const paymentsRoutes = require("./routes/payments.routes");
const categoriesRoutes = require("./routes/categories.routes");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => res.json({ ok: true }));

app.use("/api/users", usersRoutes);
app.use("/api/products", productsRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api/categories", categoriesRoutes);

connectDB(process.env.MONGO_URI).then(() => {
  app.listen(process.env.PORT || 5000, () =>
    console.log(`🚀 API running on http://localhost:${process.env.PORT || 5000}`)
  );
});
