import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function PublicNavbar() {

    const navigate = useNavigate();
    const [loggedIn, setLoggedIn] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("token");
        setLoggedIn(!!token);
    }, []);

    const handleDashboard = () => {
        navigate("/dashboard");
    };

    return (
        <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">

            {/* Logo */}
            <Link to="/" className="text-3xl font-bold text-blue-600">
                IMS
            </Link>

            {/* Right Side */}
            <div className="flex items-center gap-6">

                <Link
                    to="/"
                    className="text-gray-700 hover:text-blue-600 font-medium"
                >
                    Home
                </Link>

                {!loggedIn ? (
                    <Link
                        to="/login"
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
                    >
                        Login
                    </Link>
                ) : (
                    <button
                        onClick={handleDashboard}
                        className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                    >
                        Dashboard
                    </button>
                )}

            </div>
        </nav>
    );
}

export default PublicNavbar;