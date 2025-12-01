// src/pages/Cart/Cart.js
import React, { useContext } from "react";
import { ProductContext } from "../../Components/ProductContext/ProductContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

const Cart = () => {
  const { cartItems } = useContext(ProductContext);
  const navigate = useNavigate();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price, 0);

  const handleProceedToCheckout = () => {
    if (cartItems.length > 0) {
      navigate("/checkout", { state: { cartItems } });
    } else {
      alert("Your cart is empty!");
    }
  };

  return (
    <div className="cart-page">
      <h2 className="cart-title">🛒 Your Shopping Cart</h2>

      {cartItems.length > 0 ? (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-img" />

                <div className="cart-item-info">
                  <h3>{item.name}</h3>
                  <p className="price">Price: ₹{item.price}</p>
                </div>

                <div className="cart-item-actions">
                  <button className="quantity-btn">−</button>
                  <span className="quantity">1</span>
                  <button className="quantity-btn">+</button>
                </div>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h3>Cart Summary</h3>
            <p>Total Items: {cartItems.length}</p>
            <p>
              Total Price: <strong>₹{totalPrice.toFixed(2)}</strong>
            </p>
            <button className="checkout-btn" onClick={handleProceedToCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      ) : (
        <p className="empty-cart">Your cart is empty 🛍️</p>
      )}
    </div>
  );
};

export default Cart;
