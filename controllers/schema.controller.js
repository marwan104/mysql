const { getPool } = require("../config/database");

async function columnExists(db, table, column) {
  const [rows] = await db.execute(
    `SELECT COUNT(*) AS count FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = ? AND COLUMN_NAME = ?`,
    [table, column]
  );
  return rows[0].count > 0;
}

exports.addCategory = async (req, res, next) => {
  try {
    const db = await getPool();
    if (await columnExists(db, "Products", "Category")) {
      return res.status(409).json({ message: "Category column already exists" });
    }
    await db.query("ALTER TABLE Products ADD COLUMN Category VARCHAR(100)");
    res.json({ message: "Category column added to Products" });
  } catch (error) { next(error); }
};

exports.removeCategory = async (req, res, next) => {
  try {
    const db = await getPool();
    if (!(await columnExists(db, "Products", "Category"))) {
      return res.status(404).json({ message: "Category column does not exist" });
    }
    await db.query("ALTER TABLE Products DROP COLUMN Category");
    res.json({ message: "Category column removed from Products" });
  } catch (error) { next(error); }
};

exports.changeContactNumberType = async (req, res, next) => {
  try {
    const db = await getPool();
    await db.query("ALTER TABLE Suppliers MODIFY ContactNumber VARCHAR(15)");
    res.json({ message: "ContactNumber changed to VARCHAR(15)" });
  } catch (error) { next(error); }
};

exports.requireProductName = async (req, res, next) => {
  try {
    const db = await getPool();
    const [rows] = await db.query("SELECT COUNT(*) AS count FROM Products WHERE ProductName IS NULL");
    if (rows[0].count > 0) {
      return res.status(409).json({ message: "Cannot add NOT NULL: some products have a NULL ProductName" });
    }
    await db.query("ALTER TABLE Products MODIFY ProductName VARCHAR(50) NOT NULL");
    res.json({ message: "ProductName is now NOT NULL" });
  } catch (error) { next(error); }
};