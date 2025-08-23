/*const asyncHandeler = require("express-async-handler")
const User = require("../models/userModel")
const jwt=require("jsonwebtoken")

const express = require("express");
const cookieParser = require("cookie-parser");
const app = express();
app.use(cookieParser());

const checkAuthenticity = asyncHandeler(async(req,res,next) =>{
    try{
        console.log("tryyy in authmiddleware")
        console.log(req.cookies.cookieToken)
        console.log(req.cookies.token)

        const token = req.cookies.token
        console.log("token isss",token)

        if(!token){
            res.status(401)
            throw new Error("please login Not autharized ") 
        }

        //token came
        const verificationPassed = jwt.verify(token, process.env.JWT_SECRET_KEY)

        //get user by id from token(usercontroller line 6)
        user = await User.findById(verificationPassed.id).select("-password")
        
        if (!user){
            res.status(401)
            throw new Error("user not found ") 
        }
        req.user = user
        next() 

        

    }catch(error){
        res.status(401)
        throw new Error("catch please login Not autharized ") 
        
    }

    
});

module.exports = checkAuthenticity

*/

const asyncHandler = require('express-async-handler')
const User = require('../models/userModel')
const jwt = require('jsonwebtoken')

/*const cookies = require("cookie-parser");
var express = require('express');
var app = express();

app.use(cookies());*/
const express = require('express')

const cookieParser = require('cookie-parser')
const app = express()

app.use(cookieParser())

const protect = asyncHandler(async (req, res, next) => {
  try {
    // const token = req.cookies.token;
    // console.log("token ", req.cookies.token)
    // console.log("token ", req.cookies)
    // console.log("token ", req.cookie)
    const authHeader = req.headers['authorization']
    token = authHeader && authHeader.split(' ')[1]
    console.log('token fz:auth:', token)

    if (!token) {
      res.status(401)
      throw new Error('Not authorized, please login')
    }

    // Verify Token
    const verified = jwt.verify(token, process.env.JWT_SECRET_KEY)
    // Get user id from token
    const user = await User.findById(verified.id).select('-password')

    if (!user) {
      res.status(401)
      throw new Error('User not found')
    }
    req.user = user
    next()
  } catch (error) {
    res.status(401)
    throw new Error('Not authorized, please login')
  }
})

module.exports = protect
