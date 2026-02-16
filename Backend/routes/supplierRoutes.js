const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const adminOnly = require("../middleware/roleMiddleware");
const { deleteSupplier } = require("../controllers/supplierController");

const {
    createSupplier,
    getSuppliers
} = require("../controllers/supplierController");

// only admin can add supplier
router.post("/", protect, adminOnly, createSupplier);

// any logged user can view
router.get("/", protect, getSuppliers);

router.delete("/:id", protect, adminOnly, deleteSupplier);

module.exports = router;