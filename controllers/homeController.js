const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

const homeController = {
  // Trang chủ
  index: async (req, res) => {
    try {
      const { search, supplier } = req.query;
      let query = {};

      // Tìm kiếm theo tên sản phẩm
      if (search) {
        query.name = { $regex: search, $options: "i" };
      }

      // Lọc theo nhà cung cấp
      if (supplier) {
        query.supplier = supplier;
      }

      const products = await Product.find(query)
        .populate("supplier")
        .sort({ createdAt: -1 })
        .limit(20);

      const suppliers = await Supplier.find().sort({ name: 1 });

      res.render("index", {
        title: "Trang Chủ - Danh Sách Sản Phẩm",
        products,
        suppliers,
        search: search || "",
        selectedSupplier: supplier || "",
        user: req.session,
      });
    } catch (error) {
      res.status(500).render("error", {
        title: "Lỗi",
        message: "Không thể tải trang chủ",
      });
    }
  },
};

module.exports = homeController;
