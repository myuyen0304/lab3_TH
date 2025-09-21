require("dotenv").config();
const express = require("express");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const path = require("path");
const connectDB = require("./config/database");
const sessionConfig = require("./config/session");

// Import routes
const indexRoutes = require("./routes/index");
const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const supplierRoutes = require("./routes/suppliers");

const app = express();
const PORT = process.env.PORT || 3000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session(sessionConfig));

// Static files
app.use(express.static(path.join(__dirname, "public")));

// View engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.use("/", indexRoutes);
app.use("/auth", authRoutes);
app.use("/products", productRoutes);
app.use("/suppliers", supplierRoutes);

// 404 handler
app.use("*", (req, res) => {
  res.status(404).render("error", {
    title: "Không Tìm Thấy Trang",
    message: "Trang bạn đang tìm kiếm không tồn tại.",
    user: req.session,
  });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).render("error", {
    title: "Lỗi Server",
    message: "Đã có lỗi xảy ra trên server. Vui lòng thử lại sau.",
    user: req.session,
  });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
