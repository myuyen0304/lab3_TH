const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { redirectIfLoggedIn } = require("../middleware/auth");

// Routes authentication
router.get("/register", redirectIfLoggedIn, authController.showRegister);
router.post("/register", redirectIfLoggedIn, authController.register);

router.get("/login", redirectIfLoggedIn, authController.showLogin);
router.post("/login", redirectIfLoggedIn, authController.login);

router.get(
  "/forgot-password",
  redirectIfLoggedIn,
  authController.showForgotPassword
);
router.post(
  "/forgot-password",
  redirectIfLoggedIn,
  authController.forgotPassword
);

router.post("/logout", authController.logout);

module.exports = router;
