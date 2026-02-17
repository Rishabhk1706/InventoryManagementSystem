const Product = require("../models/Product");

// CREATE PRODUCT
exports.createProduct = async (req, res) => {
    try {
        const existing = await Product.findOne({ sku: req.body.sku });
        if (existing)
            return res.status(400).json({ message: "SKU already exists" });

        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET ALL PRODUCTS
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find().populate("supplier", "name phone");
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


// GET SINGLE PRODUCT
exports.getProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// UPDATE PRODUCT
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedProduct = await Product.findByIdAndUpdate(
            id,
            req.body,
            { returnDocument: "after" }
        ).populate("supplier");

        if (!updatedProduct)
            return res.status(404).json({ message: "Product not found" });

        res.json(updatedProduct);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE PRODUCT
exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json({ message: "Product deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET LOW STOCK PRODUCTS
exports.getLowStock = async (req, res) => {
    try {
        const lowStockProducts = await Product.find({
            $expr: { $lte: ["$quantity", "$reorderLevel"] }
        });

        res.json(lowStockProducts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
