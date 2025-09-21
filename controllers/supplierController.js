const Supplier = require("../models/Supplier");

const supplierController = {
  // Hiển thị danh sách nhà cung cấp
  index: async (req, res) => {
    try {
      const suppliers = await Supplier.find().sort({ createdAt: -1 });
      res.render("suppliers/index", {
        title: "Quản Lý Nhà Cung Cấp",
        suppliers,
        user: req.session,
      });
    } catch (error) {
      res.status(500).render("error", {
        title: "Lỗi",
        message: "Không thể tải danh sách nhà cung cấp",
      });
    }
  },

  // Hiển thị form tạo nhà cung cấp
  create: (req, res) => {
    res.render("suppliers/form", {
      title: "Thêm Nhà Cung Cấp",
      supplier: null,
      error: null,
      user: req.session,
    });
  },

  // Xử lý tạo nhà cung cấp
  store: async (req, res) => {
    try {
      const { name, address, phone } = req.body;

      const supplier = new Supplier({ name, address, phone });
      await supplier.save();

      res.redirect("/suppliers");
    } catch (error) {
      res.render("suppliers/form", {
        title: "Thêm Nhà Cung Cấp",
        supplier: req.body,
        error: error.message,
        user: req.session,
      });
    }
  },

  // Hiển thị form chỉnh sửa nhà cung cấp
  edit: async (req, res) => {
    try {
      const supplier = await Supplier.findById(req.params.id);
      if (!supplier) {
        return res.status(404).render("error", {
          title: "Không Tìm Thấy",
          message: "Nhà cung cấp không tồn tại",
        });
      }

      res.render("suppliers/form", {
        title: "Chỉnh Sửa Nhà Cung Cấp",
        supplier,
        error: null,
        user: req.session,
      });
    } catch (error) {
      res.status(500).render("error", {
        title: "Lỗi",
        message: "Không thể tải thông tin nhà cung cấp",
      });
    }
  },

  // Xử lý cập nhật nhà cung cấp
  update: async (req, res) => {
    try {
      const { name, address, phone } = req.body;
      const supplier = await Supplier.findByIdAndUpdate(
        req.params.id,
        { name, address, phone },
        { new: true, runValidators: true }
      );

      if (!supplier) {
        return res.status(404).render("error", {
          title: "Không Tìm Thấy",
          message: "Nhà cung cấp không tồn tại",
        });
      }

      res.redirect("/suppliers");
    } catch (error) {
      const supplier = await Supplier.findById(req.params.id);
      res.render("suppliers/form", {
        title: "Chỉnh Sửa Nhà Cung Cấp",
        supplier: { ...supplier.toObject(), ...req.body },
        error: error.message,
        user: req.session,
      });
    }
  },

  // Xử lý xóa nhà cung cấp
  delete: async (req, res) => {
    try {
      const supplier = await Supplier.findByIdAndDelete(req.params.id);
      if (!supplier) {
        return res.status(404).json({ error: "Nhà cung cấp không tồn tại" });
      }

      res.redirect("/suppliers");
    } catch (error) {
      res.status(500).json({ error: "Không thể xóa nhà cung cấp" });
    }
  },
};

module.exports = supplierController;
