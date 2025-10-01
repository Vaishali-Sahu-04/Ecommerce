const express = require('express');
const connectDB = require('./connection');
const userRouter = require('./routes/user');
const productRoutes = require('./routes/product');
const cartRouter = require('./routes/cart');
const productRouter = require('./routes/product');
const cors = require('cors');

const app = express();
const PORT = 3000;

connectDB();
app.use(cors())
app.use(express.json());

app.get("/",(req, res)=>{
    res.json({message: "API is running..."})
})
app.use("/api/users/", userRouter)
app.use("/api/products/", productRouter);
app.use("/api/carts/", cartRouter);

app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));