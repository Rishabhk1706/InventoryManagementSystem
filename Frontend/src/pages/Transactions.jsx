import { useEffect, useState } from "react";
import API from "../api/axios";

function Transactions() {

    const [transactions, setTransactions] = useState([]);

    const fetchTransactions = async () => {
        try {
            const res = await API.get("/stock/transactions");
            setTransactions(res.data);
        } catch (err) {
            console.error("Failed to load transactions");
        }
    };

    useEffect(() => {
        fetchTransactions();
    }, []);

    const formatDate = (date) => {
        return new Date(date).toLocaleString();
    };

    return (
        <div className="space-y-6">

            <h1 className="text-2xl font-bold">Inventory Transactions</h1>

            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full text-sm">

                    <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Type</th>
                            <th className="px-6 py-3 text-left">Product</th>
                            <th className="px-6 py-3 text-left">Quantity</th>
                            <th className="px-6 py-3 text-left">User</th>
                            <th className="px-6 py-3 text-left">Date & Time</th>
                            <th className="px-6 py-3 text-left">Note</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y">

                        {transactions.map(t => (
                            <tr key={t._id} className="hover:bg-gray-50">

                                {/* TYPE BADGE */}
                                <td className="px-6 py-4">
                                    {t.type === "IN" && (
                                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">
                                            IN
                                        </span>
                                    )}

                                    {t.type === "OUT" && (
                                        <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs font-semibold">
                                            OUT
                                        </span>
                                    )}

                                    {t.type === "ADJUSTMENT" && (
                                        <span className="bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-semibold">
                                            ADJUST
                                        </span>
                                    )}
                                </td>

                                {/* PRODUCT */}
                                <td className="px-6 py-4 font-medium">
                                    {t.product?.name || "Deleted Product"}
                                </td>

                                {/* QUANTITY */}
                                <td className="px-6 py-4">
                                    {t.quantity}
                                </td>

                                {/* USER */}
                                <td className="px-6 py-4">
                                    {t.performedBy?.name || "Unknown"}
                                </td>

                                {/* DATE */}
                                <td className="px-6 py-4">
                                    {formatDate(t.createdAt)}
                                </td>

                                {/* NOTE */}
                                <td className="px-6 py-4 text-gray-600">
                                    {t.note || "-"}
                                </td>

                            </tr>
                        ))}

                        {transactions.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center py-6 text-gray-500">
                                    No transactions recorded yet
                                </td>
                            </tr>
                        )}

                    </tbody>
                </table>

            </div>

        </div>
    );
}

export default Transactions;