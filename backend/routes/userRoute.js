const express = require('express')
const router = express.Router()

const {
  signUp,
  signIn,
  signOut,
  getUser,
  loginStatus,
  updateUser,
  changePassword,
  forgotPassword,
  resetPassword,
} = require('../controllers/userController')
const checkAuthenticity = require('../middleWare/authMiddleware')

//const signUp = () =>{};

router.post('/register', signUp)
router.post('/login', signIn)
router.get('/logout', signOut)
router.get('/getuser', checkAuthenticity, getUser)
router.get('/loggedin', loginStatus)
router.patch('/updateuser', checkAuthenticity, updateUser)
router.patch('/changepassword', checkAuthenticity, changePassword)
router.post('/forgotpassword', forgotPassword)
router.put('/resetpassword/:resetToken', resetPassword)

//const User = require('../models/users')

// router.get("/", async(req, res) => {
//     const users = await User.find()
//     return res.status(200).json(users)
// })

module.exports = router
