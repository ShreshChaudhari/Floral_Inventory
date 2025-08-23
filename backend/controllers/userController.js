const asyncHandeler = require('express-async-handler')
const User = require('../models/userModel')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const { use } = require('../routes/userRoute')

const Token = require('../models/tokenModel')
const crypto = require('crypto')
const sendEmail = require('../utils/sendEmail')

// Generate Token
const tokenGeneration = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET_KEY, { expiresIn: '2d' })
}

//signup
const signUp = asyncHandeler(async (req, res) => {
  const { name, email, password } = req.body
  console.log(name, email, password)
  // Validation
  if (!name || !email || !password) {
    res.status(400)
    throw new Error('All fields are required')
  }
  if (password.length < 6) {
    res.status(400)
    throw new Error('Password has to be 6 characters')
  }

  //Check if user email already exists
  const userExists = await User.findOne({ email })

  if (userExists) {
    res.status(400)
    throw new Error('Email already registered')
  }

  // Create new user
  const user = await User.create({
    name,
    email,
    password,
  })

  //generate token
  const token = tokenGeneration(user._id)

  //send cookie
  res.cookie('token', token, {
    path: '/',
    httpOnly: true,
    expires: new Date(Date.now() + 1000 * 86400 * 2), //2day
    sameSite: 'none',
    secure: false,
  })

  if (user) {
    const { _id, name, email, photo, phone, bio } = user

    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      photo: user.photo,
      phone: user.phone,
      bio: user.bio,
      token,
      // _id,
      // name,
      // email,
      // photo,
      // phone,
      // bio,
      //token,
    })
  } else {
    res.status(400)
    throw new Error('invalid data ')
  }
})

const verifyUserInput = (req, res, next) => {
  console.log('inside fn verify user')
  if (!req.body.name || !req.body.email || !req.body.password) {
    res.status(400).json({ message: 'Missing input fields' })
    return
  }

  next()
}

//signin
const signIn = asyncHandeler(async (req, res) => {
  const { email, password } = req.body

  // Validation
  if (!email || !password) {
    res.status(400)
    throw new Error('email and password fields are required')
  }

  //chevck user already exists
  const user = await User.findOne({ email })
  if (!user) {
    res.status(400)
    throw new Error(
      'no user. SignUp register first http://localhost:5000/api/users/register/ '
    )
  }

  //check password

  let passwordMatched = await bcrypt.compare(password, user.password)

  // if (!passwordMatched) {
  //     return res.status(404).json({ error: "user not found as password didnot match" })
  // }

  //generate token
  const token = tokenGeneration(user._id)

  if (passwordMatched) {
    // Send HTTP-only cookie
    res.cookie('token', token, {
      path: '/',
      httpOnly: true,
      expires: new Date(Date.now() + 1000 * 86400 * 2), //2day
      sameSite: 'none',
      secure: false,
    })
  }

  if (user && passwordMatched) {
    const { _id, name, email, photo, phone, bio } = user

    res.status(200).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      photo: user.photo,
      phone: user.phone,
      bio: user.bio,
      token,
      // _id,
      // name,
      // email,
      // photo,
      // phone,
      // bio,
      //token,
    })
  } else {
    res.status(400)
    throw new Error('invalid email or password')
  }
  // let userObj = {
  //     name: user.name,
  //     password: user.password
  // }

  //   const token = jwt.sign(userObj, secret, { expiresIn: '2h' })
  //   res.cookie('token', token, {
  //       httpOnly: true,
  //       maxAge: 100000,
  //   })
  //   res.status(201).json(user)
})

//logout
const signOut = asyncHandeler(async (req, res) => {
  res.cookie('token', '', {
    path: '/',
    httpOnly: true,
    expires: new Date(0), //current sec so expire
    sameSite: 'none',
    secure: false,
  })
  return res.status(200).json({ message: 'Logout Successfull!!!! ' })
})

/*
//get DETAILs of user
const getUser = asyncHandeler(async(req, res,next) => {
    
    //checkAuthenticity
    console.log("req.user._id",req.user._id);
    const user = await User.findById(req.user._id) 
    console.log("user getuser details",user);

    if (user){
        const { _id, name, email, photo, phone, bio } = user;

        res.status(201).json({
            _id :user.id,
            name: user.name,
            email : user.email,
            photo :user.photo,
            phone: user.phone,
            bio:user.bio,
            // _id,
            // name,
            // email,
            // photo,
            // phone,
            // bio,
            //token,
        })
    }else{
        res.status(400)
        throw new Error("USER NOT fOund ")
    }

    res.send("get details")
});
*/

// Get User Data
const getUser = asyncHandeler(async (req, res) => {
  const user = await User.findById(req.user._id)

  if (user) {
    const { _id, name, email, photo, phone, bio } = user
    res.status(200).json({
      _id,
      name,
      email,
      photo,
      phone,
      bio,
    })
  } else {
    res.status(400)
    throw new Error('User Not Found')
  }
})

// Get Login Status
const loginStatus = asyncHandeler(async (req, res) => {
  const token = req.cookies.token
  console.log('token is ', token)
  if (!token) {
    return res.json(false)
  }

  // Verify Token
  const verified = jwt.verify(token, process.env.JWT_SECRET_KEY)
  if (verified) {
    return res.json(true)
  }
  return res.json(false)
  //res.status(200).json({message: "Logout Successfull!!!! " });
})

// Update User
const updateUser = asyncHandeler(async (req, res) => {
  const user = await User.findById(req.user._id)

  if (user) {
    const { name, email, photo, phone, bio } = user
    user.email = email
    user.name = req.body.name || name
    user.phone = req.body.phone || phone
    user.bio = req.body.bio || bio
    user.photo = req.body.photo || photo

    const updatedUser = await user.save()
    res.status(200).json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      photo: updatedUser.photo,
      phone: updatedUser.phone,
      bio: updatedUser.bio,
    })
  } else {
    res.status(404)
    throw new Error('User not found')
  }
})

//change password
const changePassword = asyncHandeler(async (req, res) => {
  const user = await User.findById(req.user._id)
  const { oldpassword, password } = req.body

  if (!user) {
    res.status(400)
    throw new Error('User not found, please signup')
  }
  //Validate
  if (!oldpassword || !password) {
    res.status(400)
    throw new Error('Please add old and password')
  }

  // check if old password matches password in DB
  const passwordIsCorrect = await bcrypt.compare(oldpassword, user.password)

  // Save new password
  if (user && passwordIsCorrect) {
    user.password = password
    await user.save()
    res.status(200).send('Password change successful')
  } else {
    res.status(400)
    throw new Error('Old password is incorrect')
  }
})

const forgotPassword = asyncHandeler(async (req, res) => {
  const { email } = req.body
  const user = await User.findOne({ email })

  if (!user) {
    res.status(404)
    throw new Error('User does not exist')
  }

  // Delete token if it exists in DB
  let token = await Token.findOne({ userId: user._id })
  if (token) {
    await token.deleteOne()
  }

  // Create Reste Token
  let resetToken = crypto.randomBytes(32).toString('hex') + user._id
  console.log(resetToken)

  // Hash token before saving to DB
  const hashedToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex')

  // Save Token to DB
  await new Token({
    userId: user._id,
    token: hashedToken,
    createdAt: Date.now(),
    expiresAt: Date.now() + 30 * (60 * 1000), // Thirty minutes
  }).save()

  // Construct Reset Url
  const resetUrl = `${process.env.FRONTEND_URL}/resetpassword/${resetToken}`

  // Reset Email
  const message = `
      <h2>Hello ${user.name}</h2>
      <p>Please click the url below to reset your password</p>  
      <p>This reset link is valid for only 30 minutes.</p>

      <a href=${resetUrl} clicktracking=off>${resetUrl}</a>

      <p>Regards...</p>
      <p>floral Team</p>
    `
  const subject = 'Reset Password Request'
  const send_to = user.email
  const sent_from = process.env.EMAIL_USER

  try {
    await sendEmail(subject, message, send_to, sent_from)
    res
      .status(200)
      .json({ success: true, message: 'Reset password Email Sent' })
  } catch (error) {
    res.status(500)
    throw new Error('Email not sent, please try again')
  }
})

// Reset Password
const resetPassword = asyncHandeler(async (req, res) => {
  const { password } = req.body
  const { resetToken } = req.params

  // Hash token, then compare to Token in DB
  const hashedToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex')

  // fIND tOKEN in DB
  const userToken = await Token.findOne({
    token: hashedToken,
    expiresAt: { $gt: Date.now() },
  })

  if (!userToken) {
    res.status(404)
    throw new Error('Invalid or Expired Token')
  }

  // Find user
  const user = await User.findOne({ _id: userToken.userId })
  user.password = password
  await user.save()
  res.status(200).json({
    message: 'Password Reset Successful, Please Login',
  })
})

module.exports = {
  signUp,
  signIn,
  signOut,
  getUser,
  loginStatus,
  updateUser,
  changePassword,
  forgotPassword,
  resetPassword,
}
