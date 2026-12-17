# Inventory Management REST API

A RESTful inventory API built with Node.js, Express.js, and MySQL (`mysql2/promise`).

## 1. Requirements

- Node.js 18+
- MySQL Server 8+
- npm

## 2. Setup

```bash
npm install
```

Copy `.env.example` to `.env` and update your MySQL credentials:

```env
PORT=8080
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=inventory_db
```

The application creates the database (if it does not exist), creates the three tables, and starts the API.

```bash
npm run dev
```

Base URL: `http://localhost:8080`

## 3. Database tables

- `Suppliers`: SupplierID, SupplierName, ContactNumber
- `Products`: ProductID, ProductName, Price, StockQuantity, SupplierID
- `Sales`: SaleID, ProductID, QuantitySold, SaleDate

Foreign keys:
- `Products.SupplierID` references `Suppliers.SupplierID` (`ON DELETE SET NULL`).
- `Sales.ProductID` references `Products.ProductID` (`ON DELETE RESTRICT`).

The initial schema intentionally leaves `Products.ProductName` nullable and uses `VARCHAR(20)` for `Suppliers.ContactNumber`, so the schema-modification endpoints demonstrate the requested changes.

## 4. Products CRUD (Requirement 2)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/products` | Create product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get product by ID |
| PUT/PATCH | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

Example POST body:

```json
{
  "ProductName": "Juice",
  "Price": 18.5,
  "StockQuantity": 25,
  "SupplierID": 1
}
```

For update, send any subset of `ProductName`, `Price`, `StockQuantity`, and `SupplierID`.

## 5. Suppliers CRUD (Requirement 3)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/suppliers` | Create supplier |
| GET | `/api/suppliers` | Get all suppliers |
| PUT/PATCH | `/api/suppliers/:id` | Update supplier |
| DELETE | `/api/suppliers/:id` | Delete supplier |

Example body:

```json
{
  "SupplierName": "FreshFoods",
  "ContactNumber": "01001234567"
}
```

Keep phone numbers as strings so the leading zero is preserved.

## 6. Sales (Requirement 4)

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/sales` | Record a sale |
| GET | `/api/sales` | Get all sales |
| GET | `/api/sales/product/:productId` | Get sales for one product |

Example body:

```json
{
  "ProductID": 1,
  "QuantitySold": 2,
  "SaleDate": "2025-05-20"
}
```

## 7. Database modification endpoints (Requirement 5)

Run these in order as needed. The Category add and remove endpoints are intentionally separate operations.

| Method | Endpoint | Operation |
|---|---|---|
| POST | `/api/schema/products/category` | Add `Category VARCHAR(100)` to Products |
| DELETE | `/api/schema/products/category` | Remove Category from Products |
| PATCH | `/api/schema/suppliers/contact-number-type` | Change ContactNumber to `VARCHAR(15)` |
| PATCH | `/api/schema/products/product-name-not-null` | Make ProductName `NOT NULL` |

The NOT NULL operation returns HTTP 409 if existing products have a NULL ProductName; update those rows first.

## 8. Seed the assignment data (Requirement 6)

Run:

```bash
npm run seed
```

This inserts or verifies:
- Supplier: FreshFoods, contact number `01001234567`
- Milk: price 15.00, stock 50
- Bread: price 10.00, stock 30
- Eggs: price 20.00, stock 40
- A sale of 2 Milk units on `2025-05-20`

The seed script is safe to run more than once for the specified supplier/products/sale.

## 9. Assignment-specific endpoints (Requirements 7–8)

| Method | Endpoint | Operation |
|---|---|---|
| PATCH | `/api/products/bread-price` | Set Bread price to 25.00 |
| DELETE | `/api/products/eggs` | Delete Eggs |

Run the seed script before these two endpoints. If Eggs has sales, MySQL will prevent deleting it because of the Sales foreign key.

## 10. Reporting endpoints (Requirements 9–13)

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/reports/total-quantity-sold` | Total quantity sold for each product (`SUM`, `LEFT JOIN`) |
| GET | `/api/reports/highest-stock` | Product with the highest stock (`ORDER BY`, `LIMIT`) |
| GET | `/api/reports/suppliers-starting-with-f` | Suppliers whose names start with F (`LIKE`) |
| GET | `/api/reports/products-never-sold` | Products with no sales (`NOT EXISTS`) |
| GET | `/api/reports/sales-details` | Sales with product name, quantity, date (`JOIN`) |

## 11. MySQL user privileges (Requirements 14–16)

Open `sql/permissions.sql`, change the password, and make sure the database name (`inventory_db`) matches your `.env` `DB_NAME`. Run the script in MySQL Workbench or the MySQL CLI using an administrator account.

The script:
1. Creates `store_manager`.
2. Grants SELECT, INSERT, UPDATE on all tables.
3. Revokes UPDATE on all tables.
4. Grants DELETE only on `Sales`.

Therefore, the final effective permissions are SELECT and INSERT on all tables, plus DELETE on Sales only. The script uses `'localhost'`; if your MySQL connection uses a different host identity, adjust the account host accordingly.

## 12. Suggested testing order

1. Start MySQL.
2. Configure `.env`.
3. Run `npm install`.
4. Run `npm run dev` (database and tables are created automatically).
5. Run `npm run seed`.
6. Test Products and Suppliers CRUD.
7. Test Sales endpoints.
8. Test the four schema-modification endpoints.
9. Test Bread price update and Eggs deletion.
10. Test all five report endpoints.
11. Run `sql/permissions.sql` using an administrator account.

## 13. Notes

- All request values are passed using parameterized SQL queries.
- `ContactNumber` is treated as a string to preserve leading zeros.
- Product deletion is restricted when sales reference that product.
- Supplier deletion sets the related products' SupplierID to NULL.
- Do not expose database administration or permission scripts as public API endpoints.
