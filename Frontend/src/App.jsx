import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import AddProduct from "./pages/AddProduct";
import Transactions from "./pages/Transactions";
import DeadStock from "./pages/DeadStock";
import CreateStaff from "./pages/CreateStaff";
import Layout from "./components/Layouts";
import ProtectedRoute from "./components/ProtectedRoute";
import Suppliers from "./pages/Suppliers";
import Home from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        
        <Route
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/products" element={<Products />} />
          <Route path="/add-product" element={<AddProduct />} />
          <Route path="/add-product/:id" element={<AddProduct />} />
          <Route path="/transactions" element={<Transactions />} />
          <Route path="/deadstock" element={<DeadStock />} />
          <Route path="/create-staff" element={<CreateStaff />} />
          <Route path="/suppliers" element={<Suppliers />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;