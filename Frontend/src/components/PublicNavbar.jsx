import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

function PublicNavbar() {

    const navigate = useNavigate();
    const [loggedIn, setLoggedIn] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const token = localStorage.getItem("token");
        setLoggedIn(!!token);
    }, []);

    const handleDashboard = () => {
        navigate("/dashboard");
    };

    return (
        <nav className="bg-gray-900 shadow-md px-8 py-4 flex justify-between items-center">

            {/* Logo */}
            <Link
                to="/"
                className="flex items-center gap-2 text-3xl font-bold text-blue-400"
            >
                <img src="/logo.svg" alt="IMS Logo" className="w-8 h-8" />
                IMS
            </Link>

            {/* Right Side */}
            <div className="flex items-center gap-6">

                {location.pathname !== "/" && (
                    <Link
                        to="/"
                        className="text-white hover:text-blue-600 font-medium"
                    >
                        Home
                    </Link>
                )}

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