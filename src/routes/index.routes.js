const express = require("express");
const router = express.Router();//it is used to create new API's

router.use((req,res,next) => {
    console.log("This Middleware is between router and api");
    next();
});

router.get("/",(req,res) => {
    res.json({
        message : "Welcome to the World"
    })
})

module.exports = router;