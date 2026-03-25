import React, { useCallback, useContext, useEffect, useMemo, useState } from 'react';
import CategoryBar from '../components/CategoryBar';
import SearchBar from '../components/SearchBar';
import './ShowProducts.css';
import { Link, useNavigate } from 'react-router-dom'; // ✅ import useNavigate
import ProductContext from '../contexts/ProductContext';

const ShowProducts2 = () => {
  const { products, loading, error, addToCart } = useContext(ProductContext); // ✅ include addToCart
  const [filteredProducts, setFilteredProducts] = useState([]);
  const navigate = useNavigate(); // ✅ initialize navigate

  useEffect(() => {
    setFilteredProducts(products);
  }, [products]);

  const allCategories = useMemo(() => {
    const categories = products.map(p => p.category);
    const uniqueCategories = new Set(categories);
    return ["All", ...uniqueCategories];
  }, [products]);

  // filter by category
  const filterByCategory = useCallback(
    (selectedCategory) => {
      if (selectedCategory === "All") {
        setFilteredProducts(products);
      } else {
        setFilteredProducts(products.filter(p => p.category === selectedCategory));
      }
    },
    [products]
  );

  // search filter
  function searchByTitle(event) {
    const searchText = event.target.value.toLowerCase();
    setFilteredProducts(
      products.filter(product =>
        product.title.toLowerCase().includes(searchText)
      )
    );
  }

  if (loading) return <p className="loading">Loading products...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <>
      <h2 className="page-heading">Our Products</h2>
      <CategoryBar list={allCategories} handleClick={filterByCategory} />
      <SearchBar handleChange={searchByTitle} />

      <div className="parent-container">
        {filteredProducts.map((product) => (
          <div key={product._id} className="card">
            <Link to={`/single/${product.id}`}>
              <img
                className="card-img-top"
                src={product.image}
                alt={product.title}
              />
            </Link>
            <div className="card-body">
              <h5 className="card-title">{product.title}</h5>
              <p className="card-text">
                {product.description.length > 100
                  ? product.description.substring(0, 100) + "..."
                  : product.description}
              </p>
              <p className="card-price">₹{product.price}</p>

              {/* ✅ Add to Cart + Navigate */}
              <button
                className="btn btn-primary"
                onClick={() => {
                  addToCart(product.id);
                  navigate('/cart'); // ✅ redirect to ShowCart
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ShowProducts2;