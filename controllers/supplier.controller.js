const { getPool } = require("../config/database");

exports.createSupplier = async (req, res, next) => {
  try {
    const { SupplierName, ContactNumber } = req.body;
    if (!SupplierName) return res.status(400).json({ message: "SupplierName is required" });
    const db = await getPool();
    const [result] = await db.execute(
      "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
      [SupplierName, ContactNumber ?? null]
    );
    const [rows] = await db.execute("SELECT * FROM Suppliers WHERE SupplierID = ?", [result.insertId]);
    res.status(201).json(rows[0]);
  } catch (error) { next(error); }
};

exports.getAllSuppliers = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.query("SELECT * FROM Suppliers ORDER BY SupplierID");
    res.json(rows);
  } catch (error) { next(error); }
};

exports.updateSupplier = async (req, res, next) => {
  try {
    const allowed = ["SupplierName", "ContactNumber"];
    const fields = allowed.filter((field) => Object.prototype.hasOwnProperty.call(req.body, field));
    if (!fields.length) return res.status(400).json({ message: "Provide SupplierName or ContactNumber" });
    const db = await getPool();
    const assignments = fields.map((field) => `\`${field}\` = ?`).join(", ");
    const values = fields.map((field) => req.body[field]);
    values.push(req.params.id);
    const [result] = await db.execute(`UPDATE Suppliers SET ${assignments} WHERE SupplierID = ?`, values);
    if (!result.affectedRows) return res.status(404).json({ message: "Supplier not found" });
    const [rows] = await db.execute("SELECT * FROM Suppliers WHERE SupplierID = ?", [req.params.id]);
    res.json(rows[0]);
  } catch (error) { next(error); }
};

exports.deleteSupplier = async (req, res, next) => {
  try {
    const db = await getPool();
    const [result] = await db.execute("DELETE FROM Suppliers WHERE SupplierID = ?", [req.params.id]);
    if (!result.affectedRows) return res.status(404).json({ message: "Supplier not found" });
    res.json({ message: "Supplier deleted successfully" });
  } catch (error) { next(error); }
};