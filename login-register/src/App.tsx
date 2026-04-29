import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AuthLayout from "./layout/AuthLayout";
import Login from "./components/login/Login";
import Register from './components/register/Register'
import Home from "./components/Home";
import { Toaster } from 'react-hot-toast';
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import BlogAdd from "./pages/BlogAdd";
import List from "./pages/List";

export default function App() {
    return (
        <Router>
            <Toaster position="top-right" reverseOrder={false} />
            <Routes>
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/add" element={<BlogAdd />} />
                    <Route path="list" element={<List />} />
                </Route>
                <Route element={<AuthLayout />}>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                </Route>

            </Routes>
        </Router>
    )
}
