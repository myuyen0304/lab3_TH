const User = require("../models/User");

const authController = {
  // Hiển thị trang đăng ký
  showRegister: (req, res) => {
    res.render("register", {
      title: "Đăng Ký",
      error: null,
    });
  },

  // Xử lý đăng ký
  register: async (req, res) => {
    try {
      const { username, password, email, phone } = req.body;

      // Kiểm tra user đã tồn tại
      const existingUser = await User.findOne({
        $or: [{ username }, { email }],
      });

      if (existingUser) {
        return res.render("register", {
          title: "Đăng Ký",
          error: "Username hoặc email đã tồn tại",
        });
      }

      // Tạo user mới
      const user = new User({ username, password, email, phone });
      await user.save();

      res.redirect("/auth/login?message=Đăng ký thành công");
    } catch (error) {
      res.render("register", {
        title: "Đăng Ký",
        error: "Có lỗi xảy ra: " + error.message,
      });
    }
  },

  // Hiển thị trang đăng nhập
  showLogin: (req, res) => {
    const message = req.query.message || null;
    res.render("login", {
      title: "Đăng Nhập",
      error: null,
      message,
    });
  },

  // Xử lý đăng nhập
  login: async (req, res) => {
    try {
      const { username, password } = req.body;

      // Tìm user
      const user = await User.findOne({ username });
      if (!user) {
        return res.render("login", {
          title: "Đăng Nhập",
          error: "Username không tồn tại",
          message: null,
        });
      }

      // Kiểm tra password
      const isMatch = await user.comparePassword(password);
      if (!isMatch) {
        return res.render("login", {
          title: "Đăng Nhập",
          error: "Mật khẩu không đúng",
          message: null,
        });
      }

      // Tạo session
      req.session.userId = user._id;
      req.session.username = user.username;

      res.redirect("/");
    } catch (error) {
      res.render("login", {
        title: "Đăng Nhập",
        error: "Có lỗi xảy ra: " + error.message,
        message: null,
      });
    }
  },

  // Hiển thị trang quên mật khẩu
  showForgotPassword: (req, res) => {
    res.render("forgot-password", {
      title: "Quên Mật Khẩu",
      error: null,
      message: null,
    });
  },

  // Xử lý quên mật khẩu (đơn giản)
  forgotPassword: async (req, res) => {
    try {
      const { email } = req.body;

      const user = await User.findOne({ email });
      if (!user) {
        return res.render("forgot-password", {
          title: "Quên Mật Khẩu",
          error: "Email không tồn tại trong hệ thống",
          message: null,
        });
      }

      // Trong thực tế, bạn sẽ gửi email reset password
      // Ở đây chỉ hiển thị thông báo
      res.render("forgot-password", {
        title: "Quên Mật Khẩu",
        error: null,
        message: "Vui lòng liên hệ admin để reset mật khẩu",
      });
    } catch (error) {
      res.render("forgot-password", {
        title: "Quên Mật Khẩu",
        error: "Có lỗi xảy ra: " + error.message,
        message: null,
      });
    }
  },

  // Xử lý đăng xuất
  logout: (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        console.error("Error destroying session:", err);
      }
      res.redirect("/auth/login");
    });
  },
};

module.exports = authController;
