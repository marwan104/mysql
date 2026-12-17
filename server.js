require("dotenv").config();

const express = require("express");
const { initializeDatabase } = require("./config/database");

const productRoutes = require("./routes/product.routes");
const supplierRoutes = require("./routes/supplier.routes");
const salesRoutes = require("./routes/sales.routes");
const schemaRoutes = require("./routes/schema.routes");
const reportRoutes = require("./routes/report.routes");
const specialRoutes = require("./routes/special.routes");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Inventory Management API is running" });
});

app.use("/api/products", productRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/sales", salesRoutes);
app.use("/api/schema", schemaRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api", specialRoutes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || "Internal server error"
  });
});

const PORT = process.env.PORT || 8080;

initializeDatabase()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((error) => {
    console.error("Failed to initialize database:", error);
    process.exit(1);
  });