const Transaction = require("../models/Transaction");

exports.monthlyReport = async (req, res) => {
    try {

        const report = await Transaction.aggregate([
            {
                $group: {
                    _id: {
                        month: { $month: "$createdAt" },
                        type: "$type"
                    },
                    total: { $sum: "$quantity" }
                }
            },
            { $sort: { "_id.month": 1 } }
        ]);

        res.json(report);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.topSellingProducts = async (req, res) => {
    try {

        const result = await Transaction.aggregate([
            {
                $match: { type: "OUT" }
            },
            {
                $group: {
                    _id: "$product",
                    totalSold: { $sum: "$quantity" }
                }
            },
            {
                $sort: { totalSold: -1 }
            },
            {
                $limit: 5
            },
            {
                $lookup: {
                    from: "products",
                    localField: "_id",
                    foreignField: "_id",
                    as: "product"
                }
            },
            {
                $unwind: "$product"
            },
            {
                $project: {
                    name: "$product.name",
                    price: "$product.price",
                    totalSold: 1,
                    revenue: { $multiply: ["$totalSold", "$product.price"] }
                }
            }
        ]);

        res.json(result);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
