# Hệ Thống Quản Lý Sản Phẩm và Nhà Cung Cấp

## Mô tả

Website quản lý sản phẩm và nhà cung cấp được xây dựng bằng Node.js, Express.js, MongoDB và EJS template engine.

## Tính năng chính

### 1. Hệ thống xác thực người dùng

- Đăng ký tài khoản mới
- Đăng nhập/đăng xuất với session và cookie
- Quên mật khẩu
- Bảo mật các trang quản trị (chỉ user đã đăng nhập mới truy cập được)

### 2. Quản lý nhà cung cấp

- Thêm, sửa, xóa nhà cung cấp
- Thông tin bao gồm: tên, địa chỉ, số điện thoại

### 3. Quản lý sản phẩm

- Thêm, sửa, xóa sản phẩm
- Thông tin bao gồm: tên, giá, số lượng, nhà cung cấp
- Tìm kiếm sản phẩm theo tên
- Lọc sản phẩm theo nhà cung cấp

### 4. Trang chủ

- Hiển thị danh sách sản phẩm
- Menu lọc theo nhà cung cấp
- Thanh tìm kiếm sản phẩm
- Có thể truy cập mà không cần đăng nhập

## Cài đặt và chạy

### 1. Yêu cầu hệ thống

- Node.js (v14 trở lên)
- MongoDB
- npm hoặc yarn

### 2. Cài đặt

```bash
# Clone hoặc tải project
# Di chuyển vào thư mục project
cd lab3_TH

# Cài đặt dependencies
npm install
```

### 3. Cấu hình

Chỉnh sửa file `.env`:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/lab3_th
SESSION_SECRET=your-secret-key-here
```

### 4. Chạy ứng dụng

```bash
# Chế độ development
npm run dev

# Chế độ production
npm start
```

### 5. Truy cập

Mở browser và truy cập: `http://localhost:3000`

## Cấu trúc thư mục

```
lab3_TH/
├── config/
│   ├── database.js      # Cấu hình MongoDB
│   └── session.js       # Cấu hình session
├── controllers/
│   ├── authController.js     # Xử lý authentication
│   ├── homeController.js     # Xử lý trang chủ
│   ├── productController.js  # Xử lý CRUD sản phẩm
│   └── supplierController.js # Xử lý CRUD nhà cung cấp
├── middleware/
│   └── auth.js          # Middleware xác thực
├── models/
│   ├── User.js          # Model người dùng
│   ├── Product.js       # Model sản phẩm
│   └── Supplier.js      # Model nhà cung cấp
├── routes/
│   ├── index.js         # Routes trang chủ
│   ├── auth.js          # Routes authentication
│   ├── products.js      # Routes sản phẩm
│   └── suppliers.js     # Routes nhà cung cấp
├── views/
│   ├── partials/        # Template components
│   ├── products/        # Views sản phẩm
│   ├── suppliers/       # Views nhà cung cấp
│   ├── index.ejs        # Trang chủ
│   ├── login.ejs        # Trang đăng nhập
│   ├── register.ejs     # Trang đăng ký
│   └── forgot-password.ejs # Trang quên mật khẩu
├── public/
│   ├── css/
│   │   └── style.css    # CSS styling
│   └── js/              # JavaScript files
├── app.js               # File chính của ứng dụng
├── package.json         # Dependencies và scripts
└── .env                 # Biến môi trường
```

## Hướng dẫn sử dụng

### 1. Đăng ký tài khoản

- Truy cập `/auth/register`
- Nhập thông tin: username, email, phone, password
- Sau khi đăng ký thành công, chuyển đến trang đăng nhập

### 2. Đăng nhập

- Truy cập `/auth/login`
- Nhập username và password
- Sau khi đăng nhập thành công, có thể truy cập các trang quản trị

### 3. Quản lý nhà cung cấp

- Truy cập `/suppliers` (cần đăng nhập)
- Thêm, sửa, xóa nhà cung cấp
- Nhập thông tin: tên, địa chỉ, số điện thoại

### 4. Quản lý sản phẩm

- Truy cập `/products` (cần đăng nhập)
- Thêm, sửa, xóa sản phẩm
- Nhập thông tin: tên, giá, số lượng, chọn nhà cung cấp
- Tìm kiếm và lọc sản phẩm

### 5. Trang chủ

- Truy cập `/` (không cần đăng nhập)
- Xem danh sách sản phẩm
- Tìm kiếm theo tên sản phẩm
- Lọc theo nhà cung cấp

## Công nghệ sử dụng

- **Backend**: Node.js, Express.js
- **Database**: MongoDB với Mongoose ODM
- **Template Engine**: EJS
- **Authentication**: Express-session, bcrypt
- **Frontend**: HTML5, CSS3, JavaScript
- **Styling**: Custom CSS với responsive design

## Bảo mật

- Mật khẩu được hash bằng bcrypt
- Session-based authentication
- Middleware bảo vệ các routes quản trị
- Validation dữ liệu đầu vào
- CSRF protection với HTTP-only cookies
