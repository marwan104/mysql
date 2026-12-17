const { getPool } = require("../config/database");

exports.updateBreadPrice = async (req, res, next) => {
  try {
    const db = await getPool();
    const [result] = await db.execute(
      "UPDATE Products SET Price = ? WHERE ProductName = ?",
      [25.00, "Bread"]
    );
    if (!result.affectedRows) return res.status(404).json({ message: "Bread product not found" });
    const [rows] = await db.execute("SELECT * FROM Products WHERE ProductName = ?", ["Bread"]);
    res.json({ message: "Bread price updated to 25.00", products: rows });
  } catch (error) { next(error); }
};

exports.deleteEggs = async (req, res, next) => {
  try {
    const db = await getPool();
    const [result] = await db.execute("DELETE FROM Products WHERE ProductName = ?", ["Eggs"]);
    if (!result.affectedRows) return res.status(404).json({ message: "Eggs product not found" });
    res.json({ message: "Eggs product deleted successfully", deletedRows: result.affectedRows });
  } catch (error) { next(error); }
};