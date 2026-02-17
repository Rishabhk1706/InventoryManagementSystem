import { useEffect, useState } from "react";
import API from "../api/axios";
import { useParams, useNavigate } from "react-router-dom";

function AddProduct() {

    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);

    const [suppliers, setSuppliers] = useState([]);
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        name: "",
        sku: "",
        price: "",
        quantity: "",
        reorderLevel: "",
        category: "",
        brand: "",
        supplier: ""
    });

    useEffect(() => {
        const fetchSuppliers = async () => {
            const res = await API.get("/suppliers");
            setSuppliers(res.data);
        };
        fetchSuppliers();
    }, []);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!isEdit) return;

            try {
                const res = await API.get(`/products/${id}`);

                setForm({
                    name: res.data.name || "",
                    sku: res.data.sku || "",
                    price: res.data.price || "",
                    quantity: res.data.quantity || "",
                    reorderLevel: res.data.reorderLevel || "",
                    category: res.data.category || "",
                    brand: res.data.brand || "",
                    supplier: res.data.supplier?._id || ""
                });

            } catch (err) {
                alert("Failed to load product");
            }
        };

        fetchProduct();
    }, [id, isEdit]);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            if (isEdit) {
                await API.put(`/products/${id}`, form);
                alert("Product Updated Successfully!");
            } else {
                await API.post("/products", form);
                alert("Product Added Successfully!");
            }

            navigate("/products");

        } catch (err) {
            alert(err.response?.data?.message || "Operation failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex justify-center items-start pt-10">

            <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-2xl">

                <h2 className="text-2xl font-bold mb-6 text-center">
                    {isEdit ? "Update Product" : "Add New Product"}
                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 md:grid-cols-2 gap-5"
                >

                    {/* Product Name */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Product Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* SKU */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            SKU
                        </label>
                        <input
                            type="text"
                            name="sku"
                            value={form.sku}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Price */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Price (₹)
                        </label>
                        <input
                            type="number"
                            name="price"
                            value={form.price}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Quantity */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            {isEdit ? "Current Quantity" : "Initial Quantity"}
                        </label>
                        <input
                            type="number"
                            name="quantity"
                            value={form.quantity}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Reorder Level */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Reorder Level
                        </label>
                        <input
                            type="number"
                            name="reorderLevel"
                            value={form.reorderLevel}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Brand */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Brand
                        </label>
                        <input
                            type="text"
                            name="brand"
                            value={form.brand}
                            onChange={handleChange}
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Category
                        </label>
                        <input
                            type="text"
                            name="category"
                            value={form.category}
                            onChange={handleChange}
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Supplier */}
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Supplier
                        </label>
                        <select
                            name="supplier"
                            value={form.supplier}
                            onChange={handleChange}
                            required
                            className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="">Select Supplier</option>
                            {suppliers.map((s) => (
                                <option key={s._id} value={s._id}>
                                    {s.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Submit Button */}
                    <div className="md:col-span-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition font-semibold"
                        >
                            {loading
                                ? "Saving..."
                                : isEdit
                                    ? "Update Product"
                                    : "Add Product"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
}

export default AddProduct;