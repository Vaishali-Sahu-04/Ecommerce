const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: { type: String, required: true },
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  rating: { type: Number, min: 0, max: 5 },
  image: { type: String },
  category: { type: String },
}, { timestamps: true });

const Product = mongoose.model("product", productSchema);
module.exports = Product;
