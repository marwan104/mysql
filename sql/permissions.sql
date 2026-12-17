-- Run this script using a MySQL account with CREATE USER and GRANT privileges.
-- Change the password before running this script.
-- The database name must match DB_NAME in your .env file.

CREATE USER IF NOT EXISTS 'store_manager'@'localhost'
IDENTIFIED BY 'ChangeThisStrongPassword!';

-- Requirement 14: grant SELECT, INSERT, UPDATE on all tables in the database.
GRANT SELECT, INSERT, UPDATE ON inventory_db.* TO 'store_manager'@'localhost';

-- Requirement 15: revoke UPDATE from this user.
REVOKE UPDATE ON inventory_db.* FROM 'store_manager'@'localhost';

-- Requirement 16: grant DELETE only on the Sales table.
GRANT DELETE ON inventory_db.Sales TO 'store_manager'@'localhost';

FLUSH PRIVILEGES;

-- Final effective permissions:
-- SELECT and INSERT on all tables.
-- DELETE on Sales only.
-- No UPDATE privilege.