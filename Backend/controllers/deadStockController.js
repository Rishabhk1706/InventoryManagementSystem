const Product = require("../models/Product");
const Transaction = require("../models/Transaction");

exports.getDeadStock = async (req, res) => {
    try {

        // get all sold products (OUT transactions)
        const sold = await Transaction.distinct("product", { type: "OUT" });

        // find products NOT in sold list
        const deadStock = await Product.find({
            _id: { $nin: sold }
        }).populate("supplier", "name");

        res.json(deadStock);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};