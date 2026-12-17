const router = require("express").Router();
const controller = require("../controllers/special.controller");

// Assignment-specific operations
router.patch("/products/bread-price", controller.updateBreadPrice);
router.delete("/products/eggs", controller.deleteEggs);

module.exports = router;