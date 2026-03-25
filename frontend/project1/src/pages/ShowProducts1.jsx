import React, { useEffect, useState } from 'react';
import CategoryBar from '../components/CategoryBar';
import SearchBar from '../components/SearchBar';
import './ShowProducts.css';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ShowProducts1 = () => {
  const [products, setProducts] = useState([]);
  const [buproducts, setBuproducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDataFromAPI();
  }, []);

  async function loadDataFromAPI() {
    try {
      
      const apiproducts = await axios.get("http://localhost:8087/products/allproducts");
      setProducts(apiproducts.data);
      setBuproducts(apiproducts.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  const productCategories = buproducts.map((product) => product.category);
  const distinctCategories = new Set(productCategories);
  const allCategories = ["All", ...distinctCategories];

  function filterByCategory(selectedCategory) {
    if (selectedCategory !== 'All') {
      const filteredProductsByCategory = buproducts.filter(
        (product) => product.category === selectedCategory
      );
      setProducts(filteredProductsByCategory);
    } else {
      setProducts(buproducts);
    }
  }

  function searchByTitle(event) {
    let searchText = event.target.value.toLowerCase();
    const searchedProducts = buproducts.filter(
      (product) => product.title.toLowerCase().includes(searchText)
    );
    setProducts(searchedProducts);
  }

  if (loading) {
    return <p className="loading">Loading products...</p>;
  }

  return (
    <>
      <h2 className="page-heading">Our Products</h2>
      <CategoryBar list={allCategories} handleClick={filterByCategory} />
      <SearchBar handleChange={searchByTitle} />

      <div className="parent-container">
        {products.map((product) => (
          <div key={product._id} className="card">
            {/* ✅ Use MongoDB _id for routing */}
            <Link to={`/single/${product._id}`}>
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
              <p className="card-price">${product.price}</p>
              <button className="btn btn-primary">Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default ShowProducts1;