const router = require("express").Router();
const controller = require("../controllers/sales.controller");

router.post("/", controller.createSale);
router.get("/", controller.getAllSales);
router.get("/product/:productId", controller.getSalesByProduct);

module.exports = router;