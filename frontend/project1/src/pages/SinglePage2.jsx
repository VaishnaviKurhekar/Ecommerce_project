import React, { useContext, useEffect, useState } from 'react';
import './SinglePage.css';
import { useParams, Link, useNavigate } from 'react-router-dom'; // ✅ import useNavigate
import BreadCrumbs from '../components/BreadCrumbs';
import ProductContext from '../contexts/ProductContext';

const SinglePage2 = () => {
  const star = '/myimages/star.png';
  const star_dull = '/myimages/star_dull.png';

  const { prodid } = useParams();
  const { products, loading, error, addToCart } = useContext(ProductContext);

  const [product, setProduct] = useState(null);
  const navigate = useNavigate(); // ✅ initialize navigate

  useEffect(() => {
    if (products.length > 0) {
      const singleProd = products.find((p) => p.id === Number(prodid));
      setProduct(singleProd);
    }
  }, [products, prodid]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;
  if (!product) return <p>Product not found</p>;

  /* ⭐ Rating Logic */
  const totalStars = 5;
  const rating = product?.rating?.rate || 0;
  const filledStars = Math.round(rating);

  return (
    <>
      <BreadCrumbs product={product} />

      <div className="productdisplay">
        {/* LEFT */}
        <div className="product-display-left">
          <div className="product-display-img-list">
            <img src={product.image} alt={product.title} />
          </div>
        </div>

        {/* RIGHT */}
        <div className="product-display-right">
          <h1>{product.title}</h1>

          {/* ⭐ STARS */}
          <div className="productdisplay-right-star">
            {Array.from({ length: totalStars }).map((_, i) => (
              <img
                key={i}
                src={i < filledStars ? star : star_dull}
                alt="star"
              />
            ))}
            <p>({product.rating?.count})</p>
          </div>

          {/* PRICE */}
          <div className="productdisplay-right-prices">
            <div className="productdisplay-right-price-new">
              ₹{product.price}
            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="productdisplay-right-description">
            {product.description}
          </div>

          {/* SIZE */}
          <div className="productdisplay-right-size">
            <h1>Select Size</h1>
            <div className="productdisplay-right-size-options">
              {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
                <button key={size} className="size-btn">
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* ✅ Navigate after adding to cart */}
          <button
            onClick={() => {
              addToCart(product.id);
              navigate('/cart'); // ✅ redirect to ShowCart page
            }}
          >
            ADD TO CART
          </button>
        </div>
      </div>

      <Link className="btn btn-secondary" to="/shop">
        Back To Shopping
      </Link>
    </>
  );
};

export default SinglePage2;