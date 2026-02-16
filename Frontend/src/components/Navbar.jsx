import { useNavigate } from "react-router-dom";

function Navbar() {

    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem("user"));

    const logout = () => {
        localStorage.clear();
        window.dispatchEvent(new Event("storage"));
        navigate("/");
    };

    return (
        <div className="bg-white shadow px-6 py-4 flex justify-between items-center">

            <h1
                onClick={() => navigate("/")}
                className="text-xl font-bold text-gray-800 cursor-pointer hover:text-blue-600 transition"
            >
                Inventory Management System
            </h1>

            <div className="flex items-center gap-4">

                <div className="text-right">
                    <p className="text-sm text-gray-600">
                        Welcome,
                    </p>
                    <p className="font-semibold">
                        {user?.name}
                        <span className={`ml-2 text-xs px-2 py-1 rounded-full
                            ${user?.role === "admin"
                                ? "bg-green-100 text-green-700"
                                : "bg-blue-100 text-blue-700"}`}>
                            {user?.role}
                        </span>
                    </p>
                </div>

                <button
                    onClick={logout}
                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
                >
                    Logout
                </button>

            </div>
        </div>
    );
}

export default Navbar;