const Product = require("../models/Product");
const Transaction = require("../models/Transaction");

exports.getDashboard = async (req, res) => {
    try {

        // total products
        const totalProducts = await Product.countDocuments();

        // inventory value
        const products = await Product.find();
        let inventoryValue = 0;
        products.forEach(p => {
            inventoryValue += p.price * p.quantity;
        });

        // low stock
        const lowStock = await Product.countDocuments({
            $expr: { $lte: ["$quantity", "$reorderLevel"] }
        });

        // recent transactions
        const recentTransactions = await Transaction.find()
            .populate("product", "name")
            .sort({ createdAt: -1 })
            .limit(5);

        res.json({
            totalProducts,
            inventoryValue,
            lowStock,
            recentTransactions
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.topProducts = async (req, res) => {
    try {
        const top = await Transaction.aggregate([
            { $match: { type: "OUT" } },
            {
                $group: {
                    _id: "$product",
                    totalSold: { $sum: "$quantity" }
                }
            },
            { $sort: { totalSold: -1 } },
            { $limit: 5 }
        ]);

        res.json(top);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};