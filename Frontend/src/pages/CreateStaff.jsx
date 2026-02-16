import { useEffect, useState } from "react";
import API from "../api/axios";

function CreateStaff() {

    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [staff, setStaff] = useState([]);
    const [message, setMessage] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const fetchStaff = async () => {
        const res = await API.get("/auth/staff");
        setStaff(res.data);
    };

    useEffect(() => {
        fetchStaff();
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await API.post("/auth/register", form);
            setMessage("Staff account created successfully ✔");
            setForm({ name: "", email: "", password: "" });
            fetchStaff();
        } catch (err) {
            setMessage(err.response?.data?.message || "Failed to create account");
        }
    };

    const deleteStaff = async (id) => {
        if (!window.confirm("Delete this staff account?")) return;

        try {
            await API.delete(`/auth/staff/${id}`);
            fetchStaff();
        } catch (err) {
            alert("Failed to delete user");
        }
    };

    return (
        <div className="space-y-10">

            {/* CREATE STAFF FORM */}
            <div className="flex justify-center items-start pt-6">
                <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-lg">

                    <h1 className="text-2xl font-bold mb-6 text-center">
                        Create Staff Account
                    </h1>

                    {message && (
                        <div className="mb-4 text-center text-sm text-green-700 bg-green-100 py-2 rounded">
                            {message}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-sm font-medium mb-1">Full Name</label>
                            <input
                                name="name"
                                value={form.name}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-md px-3 py-2"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Email</label>
                            <input
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                required
                                className="w-full border rounded-md px-3 py-2"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Password</label>

                            <div className="relative">
                                <input
                                    name="password"
                                    type={showPassword ? "text" : "password"}
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                    className="w-full border rounded-md px-3 py-2 pr-10"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-2 top-2 text-sm text-gray-600"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700"
                        >
                            Create Staff
                        </button>

                    </form>
                </div>
            </div>

            {/* STAFF LIST */}
            <div className="bg-white shadow rounded-xl overflow-x-auto">

                <h2 className="text-xl font-semibold px-6 py-4 border-b">
                    Staff Accounts
                </h2>

                <table className="w-full text-sm">

                    <thead className="bg-gray-100 text-xs uppercase text-gray-600">
                        <tr>
                            <th className="px-6 py-3 text-left">Name</th>
                            <th className="px-6 py-3 text-left">Email</th>
                            <th className="px-6 py-3 text-left">Role</th>
                            <th className="px-6 py-3 text-left">Action</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y">

                        {staff.map(u => (
                            <tr key={u._id} className="hover:bg-gray-50">

                                <td className="px-6 py-4 font-medium">{u.name}</td>
                                <td className="px-6 py-4">{u.email}</td>
                                <td className="px-6 py-4">
                                    <span className="bg-blue-100 text-blue-700 px-2 py-1 rounded-full text-xs">
                                        Staff
                                    </span>
                                </td>

                                <td className="px-6 py-4">
                                    <button
                                        onClick={() => deleteStaff(u._id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded-md hover:bg-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>

                            </tr>
                        ))}

                        {staff.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center py-6 text-gray-500">
                                    No staff users created yet
                                </td>
                            </tr>
                        )}

                    </tbody>
                </table>
            </div>

        </div>
    );
}

export default CreateStaff;