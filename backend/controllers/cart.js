
const Cart = require("../models/cart");
const mongoose = require('mongoose');

async function addToCart(req, res) {
  const { userId, productId, quantity } = req.body;
  try {
    // Check if cart exists for the user
    let cart = await Cart.findOne({ userId });

    if (cart) {
      // Check if product already exists in items
      const existingItem = cart.items.find(item => item.productId.toString() === productId);

      if (existingItem) {
        // Update quantity if product already exists
        existingItem.quantity += quantity;
      } else {
        // Add new product to items array
        cart.items.push({ productId, quantity });
      }

      await cart.save();
      res.json({ message: "Cart updated", cart });
    } else {
      // Create new cart
      const newCart = new Cart({
        userId,
        items: [{ productId, quantity }]
      });

      await newCart.save();
      res.json({ message: "Cart created", cart: newCart });
    }
  } catch (error) {
    res.status(500).json({ error: "Failed to update cart" });
  }
}


async function getCart(req, res) {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    res.status(200).json(cart);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch cart" });
  }
}


async function removeCart(req, res) {
   try {
    const { userId } = req.body;
    const { productId } = req.params;

    const cart = await Cart.findOne({ userId });
    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }
    // Remove item from embedded items array
    cart.items = cart.items.filter(item => item.productId.toString() !== productId);
    await cart.save();

    res.status(200).json({ message: "Item removed", cart });

  } catch (err) {
    console.error("Error removing item:", err);
    res.status(500).json({ error: "Failed to remove item" });
  }
}

async function clearCart(req, res) {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    // Clear embedded items
    cart.items = [];
    await cart.save();

    res.status(200).json({ message: "Cart cleared", cart });
  } catch (err) {
    res.status(500).json({ error: "Failed to clear cart" });
  }
}
async function updateCart(req, res) {
  try {
    const { userId, productId, quantity } = req.body;

    if (typeof quantity !== 'number' || quantity < 1) {
      return res.status(400).json({ message: 'Invalid quantity value' });
    }

    const cart = await Cart.findOne({ userId });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });

    const itemIndex = cart.items.findIndex(item => item.productId === productId);
    if (itemIndex === -1) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    cart.items[itemIndex].quantity = quantity;
    await cart.save();

    res.status(200).json({ message: 'Cart updated successfully', cart });
  } catch (error) {
    console.error('Cart update error:', error);
    res.status(500).json({ message: 'Failed to update cart', error: error.message });
  }
}



module.exports = { addToCart, getCart, removeCart, clearCart , updateCart};