import { useState, useEffect } from "react";
import ProductContext from "./ProductContext";
import axios from "axios";

function ProductContextProvider({ children }) {
  function getDefaultCart() {
    return JSON.parse(localStorage.getItem("mycart")) || {};
  }

  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState(getDefaultCart());

  useEffect(() => {
    loadDataFromAPI();
  }, []);

  async function loadDataFromAPI() {
    try {
      const response = await axios.get("http://localhost:8087/products/allproducts");
      setProducts(response.data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  }

  function addToCart(prodId) {
    setCartItems((prev) => ({
      ...prev,
      [prodId]: (prev[prodId] || 0) + 1,
    }));
  }

  function removeFromCart(prodId) {
    setCartItems((prev) => {
      const newCart = { ...prev };

      if (!newCart[prodId]) return newCart;

      if (newCart[prodId] === 1) {
        delete newCart[prodId];
      } else {
        newCart[prodId] -= 1;
      }

      return newCart;
    });
  }

  function totalCartItems() {
    let totalItems = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItems += cartItems[item];
      }
    }
    return totalItems;
  }

  // ✅ Save cart to localStorage
  useEffect(() => {
    if (Object.keys(cartItems).length > 0) {
      localStorage.setItem("mycart", JSON.stringify(cartItems));
    }
  }, [cartItems]);

  // ✅ New helpers for Checkout
  function calculateSubtotal() {
    return Object.keys(cartItems).reduce((sum, id) => {
      const product = products.find((p) => p.id === Number(id));
      if (!product) return sum;
      return sum + product.price * cartItems[id];
    }, 0);
  }

  function calculateGST(amount) {
    return amount * 0.18; // 18% GST
  }

  let sharedData = {
    products,
    cartItems,
    addToCart,
    removeFromCart,
    totalCartItems,
    calculateSubtotal, // ✅ exposed
    calculateGST,      // ✅ exposed
  };

  return (
    <ProductContext.Provider value={sharedData}>
      {children}
    </ProductContext.Provider>
  );
}

export default ProductContextProvider;