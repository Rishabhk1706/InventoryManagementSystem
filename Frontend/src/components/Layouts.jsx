import { Link, Outlet, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {

    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.clear();
        navigate("/");
    };

    return (
        <div className="flex min-h-screen">

            <div className="w-64 bg-gray-900 text-white p-5">

                <h2 className="text-xl font-bold mb-6">IMS System</h2>

                <nav className="flex flex-col space-y-3">

                    <Link to="/dashboard" className="hover:bg-gray-700 p-2 rounded">
                        Dashboard
                    </Link>

                    <Link to="/products" className="hover:bg-gray-700 p-2 rounded">
                        Products
                    </Link>

                    <Link to="/transactions" className="hover:bg-gray-700 p-2 rounded">
                        Transactions
                    </Link>

                    <Link to="/deadstock" className="hover:bg-gray-700 p-2 rounded">
                        Dead Stock
                    </Link>
                    
                    <Link to="/suppliers" className="hover:bg-gray-700 p-2 rounded">
                        Suppliers
                    </Link>

                    {user?.role === "admin" && (
                        <Link to="/create-staff" className="hover:bg-gray-700 p-2 rounded">
                            Create Staff
                        </Link>
                    )}

                </nav>
            </div>

            <div className="flex-1 flex flex-col bg-gray-100">
                <Navbar />
                <div className="p-6">
                    <Outlet />
                </div>
            </div>

        </div>
    );
}

export default Layout;