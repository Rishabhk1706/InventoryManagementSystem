import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";
import CategoryChart from "../components/CategoryChart";
import StockMovementChart from "../components/StockMovementChart";

function Dashboard() {

    const [topSelling, setTopSelling] = useState([]);
    const [data, setData] = useState(null);
    const [lowStockProducts, setLowStockProducts] = useState([]);
    const [products, setProducts] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));

    const fetchData = async () => {
        try {
            const res = await API.get("/dashboard");
            setData(res.data);

            const low = await API.get("/products/low-stock/all");
            setLowStockProducts(low.data);

            const prod = await API.get("/products");
            setProducts(prod.data);

            const top = await API.get("/reports/top-selling");
            setTopSelling(top.data);

        } catch (err) {
            console.error("Error loading dashboard", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    if (!data)
        return (
            <div className="flex items-center justify-center h-screen">
                <p className="text-xl font-semibold">Loading Dashboard...</p>
            </div>
        );

    return (
        <div className="space-y-8">

            {/* Page Title */}
            <h1 className="text-2xl font-bold">Dashboard Overview</h1>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Total Products */}
                <div className="bg-white p-6 rounded-xl shadow">
                    <h4 className="text-gray-500">Total Products</h4>
                    <p className="text-3xl font-bold text-blue-600 mt-2">
                        {data.totalProducts}
                    </p>
                </div>

                {/* Inventory Value */}
                <div className="bg-white p-6 rounded-xl shadow">
                    <h4 className="text-gray-500">Inventory Value</h4>
                    <p className="text-3xl font-bold text-green-600 mt-2">
                        ₹ {data.inventoryValue}
                    </p>
                </div>

                {/* Low Stock */}
                <div className="bg-white p-6 rounded-xl shadow">
                    <h4 className="text-gray-500">Low Stock Items</h4>
                    <p className="text-3xl font-bold text-red-600 mt-2">
                        {data.lowStock}
                    </p>
                </div>
            </div>

            {/* Low Stock Alert */}
            {lowStockProducts.length > 0 && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-4 rounded-lg">
                    <h3 className="font-bold text-lg mb-2">⚠ Low Stock Alert</h3>

                    <ul className="list-disc pl-6 space-y-1">
                        {lowStockProducts.map(p => (
                            <li key={p._id}>
                                <span className="font-semibold">{p.name}</span>
                                {" "}— Only {p.quantity} left (Reorder at {p.reorderLevel})
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            {/* Top Selling */}
            <div className="bg-white p-6 rounded-xl shadow">
                <h2 className="text-lg font-semibold mb-4">Top Selling Products</h2>

                {topSelling.length === 0 ? (
                    <p className="text-gray-500">No sales recorded yet.</p>
                ) : (
                    <table className="w-full text-sm">
                        <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                            <tr>
                                <th className="px-4 py-2 text-left">Product</th>
                                <th className="px-4 py-2 text-left">Units Sold</th>
                                <th className="px-4 py-2 text-left">Revenue</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {topSelling.map((item, index) => (
                                <tr key={index} className="hover:bg-gray-50">
                                    <td className="px-4 py-3 font-medium">{item.name}</td>
                                    <td className="px-4 py-3">{item.totalSold}</td>
                                    <td className="px-4 py-3 text-green-600 font-semibold">
                                        ₹ {item.revenue}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                <div className="bg-white p-6 rounded-xl shadow flex justify-center">
                    <CategoryChart products={products} />
                </div>

                <div className="bg-white p-6 rounded-xl shadow">
                    <StockMovementChart />
                </div>

            </div>

        </div>
    );
}

export default Dashboard;