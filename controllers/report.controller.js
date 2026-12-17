const { getPool } = require("../config/database");

exports.totalQuantitySold = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.query(`
      SELECT p.ProductID, p.ProductName,
             COALESCE(SUM(s.QuantitySold), 0) AS TotalQuantitySold
      FROM Products p
      LEFT JOIN Sales s ON p.ProductID = s.ProductID
      GROUP BY p.ProductID, p.ProductName
      ORDER BY p.ProductID
    `);
    res.json(rows);
  } catch (error) { next(error); }
};

exports.highestStock = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.query("SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1");
    if (!rows.length) return res.status(404).json({ message: "No products found" });
    res.json(rows[0]);
  } catch (error) { next(error); }
};

exports.suppliersStartingWithF = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.query("SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%' ORDER BY SupplierID");
    res.json(rows);
  } catch (error) { next(error); }
};

exports.neverSold = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.query(`
      SELECT p.* FROM Products p
      WHERE NOT EXISTS (SELECT 1 FROM Sales s WHERE s.ProductID = p.ProductID)
      ORDER BY p.ProductID
    `);
    res.json(rows);
  } catch (error) { next(error); }
};

exports.salesDetails = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.query(`
      SELECT p.ProductName, s.QuantitySold, s.SaleDate
      FROM Sales s
      INNER JOIN Products p ON p.ProductID = s.ProductID
      ORDER BY s.SaleDate, s.SaleID
    `);
    res.json(rows);
  } catch (error) { next(error); }
};