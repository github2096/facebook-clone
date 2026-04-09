const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

// ✅ use object reference (safer)
router.post("/register", userController.registerUser);
router.post("/login", userController.loginUser);
console.log(userController);

module.exports = router;