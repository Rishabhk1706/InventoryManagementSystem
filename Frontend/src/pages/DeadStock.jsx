import { useEffect, useState } from "react";
import API from "../api/axios";

function DeadStock() {

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        try {
            const res = await API.get("/deadstock");
            setItems(res.data);
        } catch (err) {
            console.error("Failed to load dead stock");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="space-y-6">

            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Dead Stock Report</h1>
                    <p className="text-gray-500 text-sm">
                        Products that are not moving or remain unsold in inventory
                    </p>
                </div>

                <div className="text-sm text-gray-500">
                    Last updated: {new Date().toLocaleString()}
                </div>
            </div>

            {/* Summary Card */}
            <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
                <h3 className="font-semibold text-yellow-800">
                    ⚠ Attention Required
                </h3>
                <p className="text-yellow-700 text-sm mt-1">
                    {items.length} product(s) are currently classified as dead stock.
                    Consider discounting, returning to supplier, or liquidation.
                </p>
            </div>

            {/* Table */}
            <div className="bg-white shadow rounded-xl overflow-x-auto">

                <table className="w-full text-sm">

                    <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Product</th>
                            <th className="px-6 py-3 text-left">SKU</th>
                            <th className="px-6 py-3 text-left">Quantity</th>
                            <th className="px-6 py-3 text-left">Supplier</th>
                            <th className="px-6 py-3 text-left">Status</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y">

                        {loading && (
                            <tr>
                                <td colSpan="5" className="text-center py-8 text-gray-500">
                                    Loading report...
                                </td>
                            </tr>
                        )}

                        {!loading && items.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-10 text-green-600 font-medium">
                                    🎉 No dead stock! Inventory is healthy.
                                </td>
                            </tr>
                        )}

                        {items.map(p => (
                            <tr key={p._id} className="hover:bg-gray-50">

                                <td className="px-6 py-4 font-medium">
                                    {p.name}
                                </td>

                                <td className="px-6 py-4 text-gray-600">
                                    {p.sku}
                                </td>

                                <td className="px-6 py-4">
                                    <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-semibold">
                                        {p.quantity} units
                                    </span>
                                </td>

                                <td className="px-6 py-4">
                                    {p.supplier?.name || "-"}
                                </td>

                                <td className="px-6 py-4">
                                    <span className="bg-red-500 text-white px-3 py-1 rounded-full text-xs">
                                        Dead Stock
                                    </span>
                                </td>

                            </tr>
                        ))}

                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default DeadStock;