
const express = require("express");
const router = express.Router();

const { getallproduct, getproductbyid } = require('../controllers/productController')

const Product = require("../models/product");

// Insert multiple products
router.post("/", async (req, res) => {
  try {
    const savedProducts = await Product.insertMany(req.body);
    res.status(201).json(savedProducts);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});


router.get("/allproducts", getallproduct)
router.get("/getproductbyid/:id", getproductbyid)

module.exports = router;
