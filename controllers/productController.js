const Product = require("../models/Product");
const Supplier = require("../models/Supplier");

const productController = {
  // Hiển thị danh sách sản phẩm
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
        .sort({ createdAt: -1 });

      const suppliers = await Supplier.find().sort({ name: 1 });

      res.render("products/index", {
        title: "Quản Lý Sản Phẩm",
        products,
        suppliers,
        search: search || "",
        selectedSupplier: supplier || "",
        user: req.session,
      });
    } catch (error) {
      res.status(500).render("error", {
        title: "Lỗi",
        message: "Không thể tải danh sách sản phẩm",
      });
    }
  },

  // Hiển thị form tạo sản phẩm
  create: async (req, res) => {
    try {
      const suppliers = await Supplier.find().sort({ name: 1 });
      res.render("products/form", {
        title: "Thêm Sản Phẩm",
        product: null,
        suppliers,
        error: null,
        user: req.session,
      });
    } catch (error) {
      res.status(500).render("error", {
        title: "Lỗi",
        message: "Không thể tải form thêm sản phẩm",
      });
    }
  },

  // Xử lý tạo sản phẩm
  store: async (req, res) => {
    try {
      const { name, price, quantity, supplier } = req.body;

      const product = new Product({
        name,
        price: parseFloat(price),
        quantity: parseInt(quantity),
        supplier,
      });
      await product.save();

      res.redirect("/products");
    } catch (error) {
      const suppliers = await Supplier.find().sort({ name: 1 });
      res.render("products/form", {
        title: "Thêm Sản Phẩm",
        product: req.body,
        suppliers,
        error: error.message,
        user: req.session,
      });
    }
  },

  // Hiển thị form chỉnh sửa sản phẩm
  edit: async (req, res) => {
    try {
      const product = await Product.findById(req.params.id).populate(
        "supplier"
      );
      if (!product) {
        return res.status(404).render("error", {
          title: "Không Tìm Thấy",
          message: "Sản phẩm không tồn tại",
        });
      }

      const suppliers = await Supplier.find().sort({ name: 1 });
      res.render("products/form", {
        title: "Chỉnh Sửa Sản Phẩm",
        product,
        suppliers,
        error: null,
        user: req.session,
      });
    } catch (error) {
      res.status(500).render("error", {
        title: "Lỗi",
        message: "Không thể tải thông tin sản phẩm",
      });
    }
  },

  // Xử lý cập nhật sản phẩm
  update: async (req, res) => {
    try {
      const { name, price, quantity, supplier } = req.body;
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        {
          name,
          price: parseFloat(price),
          quantity: parseInt(quantity),
          supplier,
        },
        { new: true, runValidators: true }
      );

      if (!product) {
        return res.status(404).render("error", {
          title: "Không Tìm Thấy",
          message: "Sản phẩm không tồn tại",
        });
      }

      res.redirect("/products");
    } catch (error) {
      const product = await Product.findById(req.params.id);
      const suppliers = await Supplier.find().sort({ name: 1 });
      res.render("products/form", {
        title: "Chỉnh Sửa Sản Phẩm",
        product: { ...product.toObject(), ...req.body },
        suppliers,
        error: error.message,
        user: req.session,
      });
    }
  },

  // Xử lý xóa sản phẩm
  delete: async (req, res) => {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);
      if (!product) {
        return res.status(404).json({ error: "Sản phẩm không tồn tại" });
      }

      res.redirect("/products");
    } catch (error) {
      res.status(500).json({ error: "Không thể xóa sản phẩm" });
    }
  },
};

module.exports = productController;
