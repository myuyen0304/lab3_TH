const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { requireAuth } = require("../middleware/auth");

// Tất cả routes product đều cần đăng nhập
router.use(requireAuth);

// Routes CRUD cho product
router.get("/", productController.index);
router.get("/create", productController.create);
router.post("/", productController.store);
router.get("/:id/edit", productController.edit);
router.post("/:id", productController.update);
router.post("/:id/delete", productController.delete);

module.exports = router;
