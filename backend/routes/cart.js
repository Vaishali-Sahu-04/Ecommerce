const express = require("express");
const router = express.Router();
const Cart = require("../models/cart");
const { addToCart, getCart, removeCart, clearCart , updateCart} = require("../controllers/cart");

// POST /api/cart/add

router.post("/add", addToCart);
router.get("/getAllCarts/:userId", getCart);
router.delete("/remove/:productId", removeCart);
router.delete("/clear/:userId", clearCart);
router.put('/updateCart', updateCart);


module.exports = router;


