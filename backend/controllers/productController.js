const pmodel = require('../models/product');
const mongoose = require('mongoose');

// Get all products
const getallproduct = async (req, res) => {
  try {
    const allproducts = await pmodel.find();
    res.status(200).json(allproducts);
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Get product by id (supports Mongo _id or numeric custom id)
const getproductbyid = async (req, res) => {
  try {
    const idParam = req.params.id;
    console.log(`[getproductbyid] idParam: ${idParam}`);
    let product = null;

    const isObjectId = mongoose.Types.ObjectId.isValid(idParam);
    console.log(`[getproductbyid] isObjectId: ${isObjectId}`);

    // If valid Mongo ObjectId, try findById
    if (isObjectId) {
      product = await pmodel.findById(idParam);
      console.log(`[getproductbyid] findById found: ${!!product}`);
    }

    // If not found yet, and idParam parses to a number, try custom numeric id
    if (!product) {
      const productId = parseInt(idParam);
      console.log(`[getproductbyid] parsed numeric id: ${productId}`);
      if (!isNaN(productId)) {
        product = await pmodel.findOne({ id: productId });
        console.log(`[getproductbyid] findOne by numeric id found: ${!!product}`);
      }
    }

    if (!product) {
      console.log('[getproductbyid] returning 404 - product not found');
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (err) {
    console.error('[getproductbyid] error:', err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { getallproduct, getproductbyid };