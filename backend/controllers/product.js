const express = require("express");
const router = express.Router();
const Product = require("../models/product");

// GET /api/products
async function getAllProducts (req, res) {
  try {
    const products = await Product.find({});
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
};

module.exports = {getAllProducts};
