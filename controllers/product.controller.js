const { getPool } = require("../config/database");

exports.createProduct = async (req, res, next) => {
  try {
    const { ProductName, Price, StockQuantity, SupplierID } = req.body;
    if (ProductName === undefined || Price === undefined || StockQuantity === undefined) {
      return res.status(400).json({ message: "ProductName, Price, and StockQuantity are required" });
    }
    const db = await getPool();
    const [result] = await db.execute(
      "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
      [ProductName, Price, StockQuantity, SupplierID ?? null]
    );
    const [rows] = await db.execute("SELECT * FROM Products WHERE ProductID = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) { next(error); }
};

exports.getAllProducts = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.query("SELECT * FROM Products ORDER BY ProductID");
    res.json(rows);
  } catch (error) { next(error); }
};

exports.getProductById = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.execute("SELECT * FROM Products WHERE ProductID = ?", [req.params.id]);
    if (!rows.length) return res.status(404).json({ message: "Product not found" });
    res.json(rows[0]);
  } catch (error) { next(error); }
};

exports.updateProduct = async (req, res, next) => {
  try {
    const allowed = ["ProductName", "Price", "StockQuantity", "SupplierID"];
    const fields = allowed.filter((field) => Object.prototype.hasOwnProperty.call(req.body, field));
    if (!fields.length) return res.status(400).json({ message: "Provide at least one product field to update" });

    const db = await getPool();
    const assignments = fields.map((field) => `\`${field}\` = ?`).join(", ");
    const values = fields.map((field) => req.body[field]);
    values.push(req.params.id);
    const [result] = await db.execute(`UPDATE Products SET ${assignments} WHERE ProductID = ?`, values);
    if (!result.affectedRows) return res.status(404).json({ message: "Product not found" });
    const [rows] = await db.execute("SELECT * FROM Products WHERE ProductID = ?", [req.params.id]);
    res.json(rows[0]);
  } catch (error) { next(error); }
};

exports.deleteProduct = async (req, res, next) => {
  try {
    const db = await getPool();
    const [result] = await db.execute("DELETE FROM Products WHERE ProductID = ?", [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (error) { next(error); }
};