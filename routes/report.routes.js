const router = require("express").Router();
const controller = require("../controllers/report.controller");

router.get("/total-quantity-sold", controller.totalQuantitySold);
router.get("/highest-stock", controller.highestStock);
router.get("/suppliers-starting-with-f", controller.suppliersStartingWithF);
router.get("/products-never-sold", controller.neverSold);
router.get("/sales-details", controller.salesDetails);

module.exports = router;