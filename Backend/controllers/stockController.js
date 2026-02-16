const Product = require("../models/Product");
const Transaction = require("../models/Transaction");

// Purchase
exports.stockIn = async (req, res) => {
    try {
        const { productId, quantity, note } = req.body;

        const product = await Product.findById(productId);
        if (!product)
            return res.status(404).json({ message: "Product not found" });

        // increase quantity
        product.quantity += quantity;
        await product.save();

        // create transaction
        await Transaction.create({
            product: productId,
            type: "IN",
            quantity,
            note,
            performedBy: req.user.id
        });

        res.json({ message: "Stock added", product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Sale
exports.stockOut = async (req, res) => {
    try {
        const { productId, quantity, note } = req.body;

        const product = await Product.findById(productId);
        if (!product)
            return res.status(404).json({ message: "Product not found" });

        if (product.quantity < quantity)
            return res.status(400).json({ message: "Not enough stock" });

        // decrease quantity
        product.quantity -= quantity;
        await product.save();

        // create transaction
        await Transaction.create({
            product: productId,
            type: "OUT",
            quantity,
            note,
            performedBy: req.user.id
        });

        res.json({ message: "Stock removed", product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// Correction
exports.adjustStock = async (req, res) => {
    try {
        const { productId, newQuantity, note } = req.body;

        const product = await Product.findById(productId);
        if (!product)
            return res.status(404).json({ message: "Product not found" });

        const difference = newQuantity - product.quantity;
        product.quantity = newQuantity;
        await product.save();

        await Transaction.create({
            product: productId,
            type: "ADJUSTMENT",
            quantity: difference,
            note,
            performedBy: req.user.id
        });

        res.json({ message: "Stock adjusted", product });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET TRANSACTION HISTORY
exports.getTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find()
            .populate("product", "name sku")
            .populate("performedBy", "name role")
            .sort({ createdAt: -1 });
            
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};