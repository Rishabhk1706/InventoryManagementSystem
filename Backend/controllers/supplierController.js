const Supplier = require("../models/Supplier");
const Product = require("../models/Product");

// CREATE SUPPLIER
exports.createSupplier = async (req, res) => {
    try {
        const supplier = await Supplier.create(req.body);
        res.status(201).json(supplier);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET ALL SUPPLIERS
exports.getSuppliers = async (req, res) => {
    try {
        const suppliers = await Supplier.find();
        res.json(suppliers);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// DELETE SUPPLIER
exports.deleteSupplier = async (req, res) => {
    try {
        const supplierId = req.params.id;

        // check if supplier is used in products
        const used = await Product.findOne({ supplier: supplierId });

        if (used) {
            return res.status(400).json({
                message: "Cannot delete supplier. It is linked to existing products."
            });
        }

        await Supplier.findByIdAndDelete(supplierId);

        res.json({ message: "Supplier deleted successfully" });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
