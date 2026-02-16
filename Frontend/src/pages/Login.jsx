import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import PublicNavbar from "../components/PublicNavbar";

function Login() {

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem("token");
        if (token) {
            navigate("/dashboard");
        }
    }, [navigate]);

    const [role, setRole] = useState("admin");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const res = await API.post("/auth/login", {
                email,
                password,
                role
            });

            login(res.data);
            window.dispatchEvent(new Event("storage"));
            navigate("/dashboard");

        } catch (err) {
            setError(err.response?.data?.message || "Invalid credentials");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100">

            <PublicNavbar />

            <div className="flex items-center justify-center pt-16">

                <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

                    <h2 className="text-2xl font-bold text-center mb-6">
                        Inventory Management System
                    </h2>

                    {/* Role Switch */}
                    <div className="flex mb-6 bg-gray-200 rounded-lg overflow-hidden">
                        <button
                            type="button"
                            onClick={() => setRole("admin")}
                            className={`w-1/2 py-2 font-semibold transition
                            ${role === "admin"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-200 text-gray-700"}`}
                        >
                            Admin Login
                        </button>

                        <button
                            type="button"
                            onClick={() => setRole("staff")}
                            className={`w-1/2 py-2 font-semibold transition
                            ${role === "staff"
                                    ? "bg-blue-600 text-white"
                                    : "bg-gray-200 text-gray-700"}`}
                        >
                            Staff Login
                        </button>
                    </div>

                    {error && (
                        <div className="mb-4 text-sm text-red-700 bg-red-100 py-2 px-3 rounded text-center">
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Email Address
                            </label>
                            <input
                                type="email"
                                placeholder="Enter email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium mb-1">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="w-full border rounded-md px-3 py-2 pr-12 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-2 top-2 text-sm text-gray-600 hover:text-black"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition font-semibold"
                        >
                            {loading ? "Logging in..." : `Login as ${role}`}
                        </button>

                    </form>

                    <p className="text-xs text-gray-400 text-center mt-6">
                        Authorized access only • Warehouse & Admin Portal
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Login;