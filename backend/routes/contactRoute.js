const express = require("express");
const { contactUs } = require("../controllers/contactController");
const router = express.Router();
const checkAuthenticity = require("../middleWare/authMiddleware");

router.post("/contact", checkAuthenticity, contactUs);

module.exports = router;





// const express = require('express');
// const router = express.Router();
// const nodemailer = require('nodemailer');
// const User = require("../models/userModel");

// router.post('/contact', async (req, res) => {
//   try {
//     const { subject,  message } = req.body;
//     const user = await User.findById(req.user._id);
//     console.log("user is ",user)
    
//   if (!user) {
//     res.status(400);
//     throw new Error("User not found, please signup");
//   }

//   //   Validation
//   if (!subject || !message) {
//     res.status(400);
//     throw new Error("Please add subject and message");
//   }

//     // Create a transporter to send email
//     const transporter = nodemailer.createTransport({
//         service: 'gmail',
//         host: 'smtp.gmail.com',
//         port: 465,
//         secure: true,
//       auth: {
//         user: 'YOUREMAIL@gmail.com', // your email address
//         pass: 'ermvhadswkwzayzw' // your email password
//       }
//     });

//     // Create email message
//     const mailOptions = {
//       from: user.email,
//       to: 'YOUREMAIL@gmail.com', // your email address
//       subject: `Floral inventory app message ${subject}`,
//       text: message
//     };

//     // Send email
//     await transporter.sendMail(mailOptions);

//     res.status(200).json({ message: 'Email sent successfully' });
//   } catch (error) {
//     console.log(error);
//     res.status(500).json({ message: 'Failed to send email' });
//   }
// });

// module.exports = router;