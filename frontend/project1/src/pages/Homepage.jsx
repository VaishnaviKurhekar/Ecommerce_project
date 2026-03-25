import React, { useContext, useMemo } from "react";
import { Link } from "react-router-dom";
import ProductContext from "../contexts/ProductContext";
import "./HomePage.css";

const HomePage = () => {
  const { products, loading, error } = useContext(ProductContext);

  // Featured products (first 4)
  const featuredProducts = useMemo(() => {
    return products?.slice(0, 4) || [];
  }, [products]);

  // ✅ Real hero image from Unsplash
  const heroImage =
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1600&q=80";

  if (loading) return <p className="loading">Loading homepage...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <main>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-text" >
          <h1>Shop Smarter, Every Day</h1>
          <p>Fashion, electronics & home essentials in one place</p>
          <Link to="/products" className="cta">
            Shop Now
          </Link>
        </div>
        <img
          src="https://media.istockphoto.com/id/1175722437/photo/beautiful-woman-with-shopping-sign-and-colorful-bags-isolated.jpg?s=2048x2048&w=is&k=20&c=6CtngrvGXViKjE4CI22he2IyacsDABoucMckMmku25Y="
          alt="Hero"
        />
      </section>
      {/* <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-overlay">
          <h1>Welcome to MyStore</h1>
          <p>Discover quality products at unbeatable prices</p>
          <Link to="/shop" className="btn btn-primary">Shop Now</Link>
        </div>
      </section> */}

      {/* Categories Section */}
     

      {/* Featured Products */}
      <section className="featured-products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {featuredProducts.map((product) => (
            <div key={product._id} className="card">
              <Link to={`/single/${product._id}`}>
                <img
                  src={
                    product.image ||
                    "https://images.unsplash.com/photo-1585386959984-a4155224a1a1?auto=format&fit=crop&w=400&q=80"
                  }
                  alt={product.title}
                  loading="lazy"
                />
              </Link>
              <div className="card-body">
                <h5>{product.title}</h5>
                <p className="card-price">₹{product.price}</p>
                <Link to={`/single/${product._id}`} className="btn btn-secondary">
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
        <Link to="/shop" className="btn btn-primary view-all">View All Products</Link>
      </section>

      {/* Promo Banner */}
      <section className="promo-banner">
        <h2>Big Sale This Week!</h2>
        <p>Up to 50% off on selected items. Don’t miss out!</p>
        <Link to="/shop" className="btn btn-danger">Grab Deals</Link>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <h2>What Our Customers Say</h2>
        <div className="testimonial-grid">
          <div className="testimonial">
            <p>"Amazing quality and fast delivery. Highly recommend!"</p>
            <span>- Priya</span>
          </div>
          <div className="testimonial">
            <p>"Great prices and excellent customer service."</p>
            <span>- Rahul</span>
          </div>
          <div className="testimonial">
            <p>"My go-to store for fashion and electronics."</p>
            <span>- Sneha</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Us</h2>
        <p>
          MyStore is your one-stop destination for fashion, electronics,
          and home essentials. We focus on quality, affordability, and
          customer satisfaction.
        </p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 MyStore. All Rights Reserved.</p>
        <div className="social-links">
          <a href="#">Facebook</a> | <a href="#">Instagram</a> | <a href="#">Twitter</a>
        </div>
      </footer>
    </main>
  );
};

export default HomePage;