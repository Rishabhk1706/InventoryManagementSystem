import { useEffect, useState } from "react";
import API from "../api/axios";

function Suppliers() {

    const [suppliers, setSuppliers] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });

    const user = JSON.parse(localStorage.getItem("user"));

    // fetch suppliers
    const fetchSuppliers = async () => {
        const res = await API.get("/suppliers");
        setSuppliers(res.data);
    };

    useEffect(() => {
        fetchSuppliers();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/suppliers", form);
            setForm({ name: "", email: "", phone: "", address: "" });
            fetchSuppliers();
        } catch (err) {
            alert(err.response?.data?.message || "Failed to add supplier");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this supplier?"))
            return;
        try {
            await API.delete(`/suppliers/${id}`);
            fetchSuppliers();
        } catch (err) {
            alert(err.response?.data?.message);
        }
    };

    return (
        <div className="space-y-8">

            <h1 className="text-2xl font-bold">Suppliers Management</h1>

            {/* Add Supplier Form (Admin Only) */}
            {user?.role === "admin" && (
                <div className="bg-white p-6 rounded-xl shadow max-w-2xl">

                    <h2 className="text-lg font-semibold mb-4">Add New Supplier</h2>

                    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">

                        <input
                            type="text"
                            name="name"
                            placeholder="Supplier Name"
                            value={form.name}
                            onChange={handleChange}
                            required
                            className="border rounded-md px-3 py-2"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={form.email}
                            onChange={handleChange}
                            className="border rounded-md px-3 py-2"
                        />

                        <input
                            type="tel"
                            name="phone"
                            placeholder="Phone"
                            value={form.phone}
                            maxLength={10}
                            onChange={handleChange}
                            className="border rounded-md px-3 py-2"
                        />

                        <input
                            type="text"
                            name="address"
                            placeholder="Address"
                            value={form.address}
                            onChange={handleChange}
                            className="border rounded-md px-3 py-2 md:col-span-2"
                        />

                        <div className="md:col-span-2">
                            <button
                                type="submit"
                                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
                            >
                                Add Supplier
                            </button>
                        </div>

                    </form>
                </div>
            )}

            {/* Supplier List */}
            <div className="bg-white rounded-xl shadow overflow-x-auto">

                <table className="w-full text-sm">

                    <thead className="bg-gray-100 text-gray-600 uppercase text-xs">
                        <tr>
                            <th className="px-6 py-3 text-left">Name</th>
                            <th className="px-6 py-3 text-left">Email</th>
                            <th className="px-6 py-3 text-left">Phone</th>
                            <th className="px-6 py-3 text-left">Address</th>
                            {user?.role === "admin" && (
                                <th className="px-6 py-3 text-left">Action</th>
                            )}
                        </tr>
                    </thead>

                    <tbody className="divide-y">

                        {suppliers.map(s => (
                            <tr key={s._id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium">{s.name}</td>
                                <td className="px-6 py-4">{s.email || "-"}</td>
                                <td className="px-6 py-4">{s.phone || "-"}</td>
                                <td className="px-6 py-4">{s.address || "-"}</td>
                                {user?.role === "admin" && (
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => handleDelete(s._id)}
                                            className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                )}
                            </tr>
                        ))}

                        {suppliers.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center py-6 text-gray-500">
                                    No suppliers added yet
                                </td>
                            </tr>
                        )}

                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default Suppliers;