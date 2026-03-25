import React, { useContext } from "react";
import ProductContext from "../contexts/ProductContext";
import { Link, useNavigate } from "react-router-dom"; // ✅ add useNavigate
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import "./ShowCart.css";

const ShowCart = () => {
  const {
    products,
    cartItems,
    addToCart,
    removeFromCart,
    totalCartItems
  } = useContext(ProductContext);

  const navigate = useNavigate(); // ✅ initialize navigate

  const cartProducts = Object.keys(cartItems || {})
    .map((id) => {
      const product = products.find((p) => p.id === Number(id));
      if (!product) return null;
      return { ...product, qty: cartItems[id] };
    })
    .filter(Boolean);

  const totalPrice = cartProducts.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const subtotal = totalPrice;
  const gst = subtotal * 0.18;
  const total = subtotal + gst;

  // ✅ Checkout handler with navigation
  const checkOut = () => {
    navigate("/checkout",{
    state: {
      products: cartProducts,   // ✅ pass products here
      subtotal,
      gst,
      total,
    },
  }); 
  };

  if (totalCartItems() === 0) {
    return (
      <div className="cart-empty">
        <h2>Your Cart is Empty </h2>
        <Link to="/shop" className="shop-btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page container">
      <h2 className="cart-title">
        My Cart ({totalCartItems()} items)
      </h2>

      <div className="row">
        {/* LEFT: Cart Items */}
        <div className="col-lg-8">
          <div className="cart-table header">
            <span>Product</span>
            <span>Price</span>
            <span>Quantity</span>
            <span>Total</span>
          </div>

          {cartProducts.map((item) => (
            <div className="cart-table row" key={item.id}>
              <div className="product-cell">
                <img src={item.image} alt={item.title} />
                <p>{item.title}</p>
              </div>

              <span>₹{item.price}</span>

              <div className="qty-cell">
                <button
                  className="qty-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  {item.qty === 1 ? <FaTrash /> : <FaMinus />}
                </button>

                <span>{item.qty}</span>

                <button
                  className="qty-btn"
                  onClick={() => addToCart(item.id)}
                >
                  <FaPlus />
                </button>
              </div>

              <span>₹{(item.price * item.qty).toFixed(2)}</span>
            </div>
          ))}
        </div>

        {/* RIGHT: Order Summary */}
        <div className="col-lg-4">
          <div className="card p-4 shadow-sm border-0 order-summary">
            <h5 className="fw-bold mb-3">Order Summary</h5>

            <div className="d-flex justify-content-between mb-2">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="d-flex justify-content-between mb-2">
              <span>GST (18%)</span>
              <span>₹{gst.toFixed(2)}</span>
            </div>

            <hr />

            <div className="d-flex justify-content-between fw-bold mb-3">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>

            <button className="btn btn-success w-100" onClick={checkOut}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowCart;