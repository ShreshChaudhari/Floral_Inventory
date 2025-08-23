const dotenv = require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bodyParse = require("body-parser");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const userRoute = require("./routes/userRoute")
const productRoute = require("./routes/productRoute");
const contactRoute = require("./routes/contactRoute");

const errorHandler = require("./middleWare/errorMiddleware")

const app = express()


//middleware
app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(bodyParse.json())
app.use(cookieParser());
app.use(cors());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//route middleware
app.use("/api/users", userRoute)
app.use("/api/products", productRoute);
app.use("/api/contactus", contactRoute);


//Routes
app.get("/", (req,res) => {
    res.send("Home Page");
})

const PORT = process.env.PORT || 5000 ;

//error Middelware
app.use(errorHandler);

// connect to mongo db and start server
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
        app.listen( PORT, () => {
            console.log(`Server is connected to port ${PORT}--------------`)

        })
    })
    .catch((err) => console.log("eeeeeeeeeeeeeee",err))
    
