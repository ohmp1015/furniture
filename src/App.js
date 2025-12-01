// src/App.js
import React from "react";
import { Routes, Route } from "react-router-dom"; // no Router here
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Components/Footer/Footer";
import Home from "./pages/Home/Home";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Shop from "./pages/Shop/Shop";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";
import Cart from "./pages/Cart/Cart";
import Registration from "./pages/Registration/Registration";
import Checkout from "./pages/Checkout/Checkout";  
import ProductContextProvider from "./Components/ProductContext/ProductContext";
import ScrollToTop from "./Components/ScrollToTop"; // Import ScrollToTop

const App = () => {
  return (
    <ProductContextProvider>
      <ScrollToTop /> {/* Scrolls to top on every navigation */}
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/register" element={<Registration />} />
        <Route path="/checkout" element={<Checkout />} />
      </Routes>
      <Footer />
    </ProductContextProvider>
  );
};

export default App;
