const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");

const {
    stockIn,
    stockOut,
    adjustStock,
    getTransactions
} = require("../controllers/stockController");

router.post("/in", protect, stockIn);
router.post("/out", protect, stockOut);
router.post("/adjust", protect, adjustStock);
router.get("/transactions", protect, getTransactions);

module.exports = router;