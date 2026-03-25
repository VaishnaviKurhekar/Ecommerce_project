const express = require("express");
require("dotenv").config();
const cors = require("cors");

const connectDB = require("./config/connectDB")
const userRouter = require("./routes/user");
const productRouter = require("./routes/product");


const app = express();
const PORT = process.env.PORT || 8087;

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/user", userRouter);
app.use("/products", productRouter);


// Start server
const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => console.log(` Server started at port ${PORT}...`));
  } catch (err) {
    console.error(" Failed to connect to DB", err);
  }
};

startServer();