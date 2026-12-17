const router = require("express").Router();
const controller = require("../controllers/schema.controller");

router.post("/products/category", controller.addCategory);
router.delete("/products/category", controller.removeCategory);
router.patch("/suppliers/contact-number-type", controller.changeContactNumberType);
router.patch("/products/product-name-not-null", controller.requireProductName);

module.exports = router;