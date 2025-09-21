const express = require("express");
const router = express.Router();
const supplierController = require("../controllers/supplierController");
const { requireAuth } = require("../middleware/auth");

// Tất cả routes supplier đều cần đăng nhập
router.use(requireAuth);

// Routes CRUD cho supplier
router.get("/", supplierController.index);
router.get("/create", supplierController.create);
router.post("/", supplierController.store);
router.get("/:id/edit", supplierController.edit);
router.post("/:id", supplierController.update);
router.post("/:id/delete", supplierController.delete);

module.exports = router;
