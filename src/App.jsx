import { useState, useEffect } from "react";
import './App.css';
import Navbar from './components/Navbar';
import Login from './users/Login';
import Registration from './users/Registration';
import Profile from './users/Profile';
import ProductIndex from './Products/ProductIndex';
import ProductAdd from './Products/ProductAdd';
import ProductEdit from './Products/ProductEdit';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Logout from './users/Logout';
import { LoginContext } from '../LoginContext';
import ProtectedRoute from './ProtectedRoute';

function App() {
  const [flag, setFlag] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem("firebaseTOKEN");
    if (token) setFlag(1);
  }, []);

  return (
    <LoginContext.Provider value={{ flag, setFlag }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Registration />} />

        {/* Protected Routes */}
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/products" element={<ProtectedRoute><ProductIndex /></ProtectedRoute>} />
        <Route path="/add" element={<ProtectedRoute><ProductAdd /></ProtectedRoute>} />
        <Route path="/product-edit/:id" element={<ProtectedRoute><ProductEdit /></ProtectedRoute>} />
        
        <Route path="/logout" element={<Logout />} />
      </Routes>
    </LoginContext.Provider>
  );
}

export default App;
