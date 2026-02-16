import { useState } from "react";
import API from "../api/axios";

function StockModal({ product, type, close, refresh }) {

    const [quantity, setQuantity] = useState("");
    const [note, setNote] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!quantity || quantity <= 0)
            return alert("Enter valid quantity");

        try {
            setLoading(true);

            let endpoint = "";

            if (type === "in") endpoint = "/stock/in";
            if (type === "out") endpoint = "/stock/out";
            if (type === "adjust") endpoint = "/stock/adjust";

            await API.post(endpoint, {
                productId: product._id,
                quantity: Number(quantity),
                note
            });

            refresh();
            close();

        } catch (err) {
            alert(err.response?.data?.message || "Operation failed");
        } finally {
            setLoading(false);
        }
    };

    const title =
        type === "in"
            ? "Stock IN"
            : type === "out"
            ? "Stock OUT"
            : "Adjust Stock";

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-50">

            {/* Modal Box */}
            <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">

                <h2 className="text-xl font-bold mb-1">
                    {title}
                </h2>

                <p className="text-gray-500 mb-5">
                    Product: <span className="font-semibold">{product.name}</span>
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Quantity */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Quantity
                        </label>
                        <input
                            type="number"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            required
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Note */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Note
                        </label>
                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Optional remark (damage, supplier, delivery, etc.)"
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex justify-end gap-3 pt-2">

                        <button
                            type="button"
                            onClick={close}
                            className="px-4 py-2 rounded-md border hover:bg-gray-100"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`px-4 py-2 rounded-md text-white ${
                                type === "in"
                                    ? "bg-green-600 hover:bg-green-700"
                                    : type === "out"
                                    ? "bg-blue-600 hover:bg-blue-700"
                                    : "bg-yellow-500 hover:bg-yellow-600"
                            }`}
                        >
                            {loading ? "Processing..." : "Confirm"}
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
}

export default StockModal;