const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const { monthlyReport } = require("../controllers/reportController");
const { topSellingProducts } = require("../controllers/reportController");

router.get("/top-selling", protect, topSellingProducts);
router.get("/monthly", protect, monthlyReport);

module.exports = router;