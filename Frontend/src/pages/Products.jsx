import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link, useNavigate } from "react-router-dom";
import StockModal from "../components/StockModal";

function Products() {

    const [search, setSearch] = useState("");
    const [products, setProducts] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [actionType, setActionType] = useState(null);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    // fetch products
    const fetchProducts = async () => {
        const res = await API.get("/products");
        setProducts(res.data);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    // open stock IN modal
    const openStockIn = (product) => {
        setSelectedProduct(product);
        setActionType("in");
    };

    // open stock OUT modal
    const openStockOut = (product) => {
        setSelectedProduct(product);
        setActionType("out");
    };

    // open adjust modal
    const openAdjust = (product) => {
        setSelectedProduct(product);
        setActionType("adjust");
    };

    // search filter
    const filteredProducts = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.sku.toLowerCase().includes(search.toLowerCase()) ||
        (p.brand && p.brand.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold">Products</h1>

                <Link to="/add-product">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition">
                        + Add Product
                    </button>
                </Link>
            </div>

            {/* Search Box */}
            <div>
                <input
                    type="text"
                    placeholder="Search by Name, SKU or Brand..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full md:w-96 border rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow overflow-x-auto">
                <table className="w-full text-sm text-left">

                    <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3">Name</th>
                            <th className="px-6 py-3">SKU</th>
                            <th className="px-6 py-3">Quantity</th>
                            <th className="px-6 py-3">Reorder</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y">

                        {filteredProducts.map(p => (
                            <tr key={p._id} className="hover:bg-gray-50">

                                <td className="px-6 py-4 font-medium text-gray-900">
                                    {p.name}
                                </td>

                                <td className="px-6 py-4">
                                    {p.sku}
                                </td>

                                <td className="px-6 py-4">
                                    {p.quantity}
                                </td>

                                <td className="px-6 py-4">
                                    {p.reorderLevel}
                                </td>

                                <td className="px-6 py-4">
                                    {p.quantity <= p.reorderLevel ? (
                                        <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs font-semibold">
                                            LOW
                                        </span>
                                    ) : (
                                        <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs font-semibold">
                                            OK
                                        </span>
                                    )}
                                </td>

                                <td className="px-6 py-4 space-x-2">

                                    <button
                                        onClick={() => openStockIn(p)}
                                        className="bg-green-600 text-white px-3 py-1 rounded-md hover:bg-green-700 transition">
                                        In
                                    </button>

                                    <button
                                        onClick={() => openStockOut(p)}
                                        className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700 transition">
                                        Out
                                    </button>

                                    <button
                                        onClick={() => openAdjust(p)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600 transition">
                                        Adjust
                                    </button>

                                    {user?.role === "admin" && (
                                        <button
                                            onClick={() => navigate(`/add-product/${p._id}`)}
                                            className="bg-gray-700 text-white px-3 py-1 rounded hover:bg-gray-900"
                                        >
                                            Update
                                        </button>
                                    )}

                                </td>
                            </tr>
                        ))}

                        {filteredProducts.length === 0 && (
                            <tr>
                                <td colSpan="6" className="text-center py-6 text-gray-500">
                                    No products found
                                </td>
                            </tr>
                        )}

                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {selectedProduct && (
                <StockModal
                    product={selectedProduct}
                    type={actionType}
                    close={() => setSelectedProduct(null)}
                    refresh={fetchProducts}
                />
            )}

        </div>
    );
}

export default Products;