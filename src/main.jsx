import { useState } from "react";
import ReactDOM from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";


import App from "./App.jsx";
import Category from "./Category.jsx";
import Blog from "./Blog.jsx";
import Bestseller from "./Bestseller.jsx";
import Cart from "./Cart.jsx";
import Login from "./Login";
import Register from "./Register";




import "bootstrap/dist/css/bootstrap.min.css";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import "bootstrap-icons/font/bootstrap-icons.css";

const Main = () => {
  
  const [cart, setCart] = useState([]);

  return (
    <HashRouter>
      <Routes>
        
        <Route path="/" element={<App cart={cart} setCart={setCart} />} />
        <Route path="/category" element={<Category />} />
        <Route path="/Bestseller" element={<Bestseller cart={cart} setCart={setCart} />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />}/>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

      </Routes>
    </HashRouter>
  );
};


ReactDOM.createRoot(document.getElementById("root")).render(<Main />);