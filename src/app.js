const express = require("express");
const indexRoutes = require("./routes/index.routes");

const app = express();

app.use((req,res,next) => {//middleware syntax
    console.log("This Middleware is in between app and routes");
    next();//we call this so that the req can move forward
})

app.use("/", indexRoutes);

module.exports = app;