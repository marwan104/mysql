const router = require("express").Router();
const controller = require("../controllers/supplier.controller");

router.post("/", controller.createSupplier);
router.get("/", controller.getAllSuppliers);
router.put("/:id", controller.updateSupplier);
router.patch("/:id", controller.updateSupplier);
router.delete("/:id", controller.deleteSupplier);

module.exports = router;