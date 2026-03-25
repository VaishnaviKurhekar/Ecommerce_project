const express = require("express");
const { registerUser, loginUser } = require("../controllers/userController");

const router = express.Router();

// POST /user/register
router.post("/register", registerUser);

// POST /user/login
router.post("/login", loginUser);

module.exports = router;