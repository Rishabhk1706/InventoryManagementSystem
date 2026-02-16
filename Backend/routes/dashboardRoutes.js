const express = require("express");
const router = express.Router();
const { getDashboard } = require("../controllers/dashboardController");
const { topProducts } = require("../controllers/dashboardController");

router.get("/top-products", topProducts);
router.get("/", getDashboard);

module.exports = router;