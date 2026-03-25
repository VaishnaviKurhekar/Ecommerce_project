import React from 'react';
import './BreadCrumbs.css';
import { Link } from 'react-router-dom';

const BreadCrumbs = ({ product }) => {
  const arrow = '/myimages/Arrow.png';

  return (
    <nav className="breadcrumbs" aria-label="breadcrumb">
      <Link to="/">HOME</Link>
      <img className="arrow-img" src={arrow} alt="arrow" />

      <Link to="/shop">SHOPPING</Link>
      <img className="arrow-img" src={arrow} alt="arrow" />

      <Link to={`/shop/${product.category}`}>{product.category}</Link>
      <img className="arrow-img" src={arrow} alt="arrow" />

      <span>{product.title}</span>
    </nav>
  );
};

export default BreadCrumbs;