require("dotenv").config();
const { initializeDatabase } = require("../config/database");

async function seed() {
  const db = await initializeDatabase();
  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    const [suppliers] = await connection.execute(
      "SELECT SupplierID FROM Suppliers WHERE SupplierName = ? LIMIT 1",
      ["FreshFoods"]
    );

    let supplierId;
    if (suppliers.length) {
      supplierId = suppliers[0].SupplierID;
      await connection.execute(
        "UPDATE Suppliers SET ContactNumber = ? WHERE SupplierID = ?",
        ["01001234567", supplierId]
      );
    } else {
      const [supplierResult] = await connection.execute(
        "INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)",
        ["FreshFoods", "01001234567"]
      );
      supplierId = supplierResult.insertId;
    }

    const products = [
      ["Milk", 15.00, 50],
      ["Bread", 10.00, 30],
      ["Eggs", 20.00, 40]
    ];

    const productIds = {};
    for (const [name, price, stock] of products) {
      const [existing] = await connection.execute(
        "SELECT ProductID FROM Products WHERE ProductName = ? AND SupplierID = ? LIMIT 1",
        [name, supplierId]
      );
      if (existing.length) {
        productIds[name] = existing[0].ProductID;
        await connection.execute(
          "UPDATE Products SET Price = ?, StockQuantity = ? WHERE ProductID = ?",
          [price, stock, productIds[name]]
        );
      } else {
        const [result] = await connection.execute(
          "INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)",
          [name, price, stock, supplierId]
        );
        productIds[name] = result.insertId;
      }
    }

    const [existingSale] = await connection.execute(
      "SELECT SaleID FROM Sales WHERE ProductID = ? AND QuantitySold = ? AND SaleDate = ? LIMIT 1",
      [productIds.Milk, 2, "2025-05-20"]
    );
    if (!existingSale.length) {
      await connection.execute(
        "INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)",
        [productIds.Milk, 2, "2025-05-20"]
      );
    }

    await connection.commit();
    console.log("Seed data inserted/verified successfully.");
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
    await db.end();
  }
}

seed().catch((error) => {
  console.error("Seeding failed:", error);
  process.exit(1);
});