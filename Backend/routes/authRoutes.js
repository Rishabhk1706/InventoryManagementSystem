const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");
const { getStaffUsers } = require("../controllers/authController");
const { deleteStaffUser } = require("../controllers/authController");

const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/roleMiddleware");

router.post("/register", protect, adminOnly, register);
router.post("/login", login);
router.get("/staff", protect, adminOnly, getStaffUsers);
router.delete("/staff/:id", protect, adminOnly, deleteStaffUser);

module.exports = router;