require('dotenv').config();
const mongoose = require("mongoose");
const connectDB = require("./config/connectDB");
const Product = require("./models/product");
const products = require("./data/data.js");

const seedDB = async () => {
  try {
    await connectDB();

    // Optional: clear old data
    await Product.deleteMany();

    // Insert products from data.js
    await Product.insertMany(products);

    console.log("Products seeded successfully!");
    mongoose.connection.close();
  } catch (err) {
    console.error("Seeding failed:", err);
    mongoose.connection.close();
  }
};

seedDB();