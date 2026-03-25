import React, { useContext, useState } from "react";
import ProductContext from "../contexts/ProductContext";
import "./CheckoutPage.css";
import { useLocation, useNavigate } from "react-router-dom";


const CheckOut = () => {
  const { calculateSubtotal, calculateGST } = useContext(ProductContext);
 const navigate = useNavigate();
const { state } = useLocation();
const cartProducts = state?.products || [];
  const subtotal = calculateSubtotal();
  const [discount, setDiscount] = useState(0);
  const [voucher, setVoucher] = useState("");
  const [message, setMessage] = useState("");

  const afterDiscount = subtotal - discount;
  const gst = calculateGST(afterDiscount);
  const grandTotal = afterDiscount + gst;
const [paymentMethod, setPaymentMethod] = useState("cod");
  function applyVoucher(code) {
    if (code === "D10") {
      const disc = 0.1 * subtotal;
      setDiscount(disc);
      setMessage("10% Discount Applied!");
    } else if (code === "D20") {
      const disc = 0.2 * subtotal;
      setDiscount(disc);
      setMessage("20% Discount Applied!");
    } else {
      setDiscount(0);
      setMessage("Invalid Voucher Code");
    }
  }
    function placeOrder() {
    navigate("/bill", {
      state: {
        products: cartProducts,
        subtotal, discount, gst, grandTotal, paymentMethod },
    });
  }



  // ✅ return must be inside the function
  return (
    <div className="container my-5">
      <div className="row justify-content-center">
        <div className="col-lg-6">
          <div className="card shadow-lg border-0 p-4 checkout-card">
            <h3 className="fw-bold mb-4 text-center">Checkout</h3>

            {subtotal === 0 ? (
              <h5 className="text-center text-muted">Your cart is empty</h5>
            ) : (
              <>
                <div className="price-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toFixed(2)}</span>
                </div>

                <div className="price-row text-success">
                  <span>Discount</span>
                  <span>- ₹{discount.toFixed(2)}</span>
                </div>

                <div className="price-row">
                  <span>After Discount</span>
                  <span>₹{afterDiscount.toFixed(2)}</span>
                </div>

                <div className="price-row">
                  <span>GST (18%)</span>
                  <span>₹{gst.toFixed(2)}</span>
                </div>

                <hr />

                <div className="price-row fw-bold fs-5">
                  <span>Grand Total</span>
                  <span>₹{grandTotal.toFixed(2)}</span>
                </div>

                <div className="mt-4">
                  <input
                    type="text"
                    placeholder="Enter voucher code"
                    className="form-control mb-2"
                    value={voucher}
                    onChange={(e) => setVoucher(e.target.value)}
                  />
                  <button
                    className="btn btn-dark w-100"
                    onClick={() => applyVoucher(voucher)}
                  >
                    Apply Coupon
                  </button>
                  {message && <p className="mt-2 text-center small">{message}</p>}
                </div>

              <div className="mt-4">
  <h5 className="fw-bold mb-3">Payment Method</h5>

  <div className="form-check">
    <input
      className="form-check-input"
      type="radio"
      name="paymentMethod"
      value="cod"
      checked={paymentMethod === "cod"}
      onChange={(e) => setPaymentMethod(e.target.value)}
    />
    <label className="form-check-label">Cash on Delivery</label>
  </div>

  <div className="form-check">
    <input
      className="form-check-input"
      type="radio"
      name="paymentMethod"
      value="card"
      checked={paymentMethod === "card"}
      onChange={(e) => setPaymentMethod(e.target.value)}
    />
    <label className="form-check-label">Credit/Debit Card</label>
  </div>

  <div className="form-check">
    <input
      className="form-check-input"
      type="radio"
      name="paymentMethod"
      value="upi"
      checked={paymentMethod === "upi"}
      onChange={(e) => setPaymentMethod(e.target.value)}
    />
    <label className="form-check-label">UPI</label>
  </div>
</div>

                <button className="btn btn-success w-100 mt-4 py-2" onClick={placeOrder}>
                  Place Order
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckOut;