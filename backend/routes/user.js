const router = require("express").Router()
const User = require("../models/user")
const { loginUser, signupUser } = require("../controllers/user")

router.get("/", async (req, res)=>{
    try {
        const users = await User.find({});
        res.status(200).json(users)
    } catch (error) {
        res.status(500).json({message: "Failed to fetch users", error: error.message})
    }           
})

router.post("/login", loginUser)

router.post("/signup", signupUser)

module.exports = router;