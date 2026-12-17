const { getPool } = require("../config/database");

exports.createSale = async (req, res, next) => {
  try {
    const { ProductID, QuantitySold, SaleDate } = req.body;
    if (!ProductID || !Number.isInteger(Number(QuantitySold)) || Number(QuantitySold) <= 0 || !SaleDate) {
      return res.status(400).json({ message: "ProductID, positive integer QuantitySold, and SaleDate are required" });
    }
    const db = await getPool();
    const [result] = await db.execute(
      "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
      [ProductID, Number(QuantitySold), SaleDate]
    );
    const [rows] = await db.execute("SELECT * FROM Sales WHERE SaleID = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) { next(error); }
};

exports.getAllSales = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.query("SELECT * FROM Sales ORDER BY SaleID");
    res.json(rows);
  } catch (error) { next(error); }
};

exports.getSalesByProduct = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.execute(
      "SELECT * FROM Sales WHERE ProductID = ? ORDER BY SaleDate",
      [req.params.productId]
    );
    res.json(rows);
  } catch (error) { next(error); }
};