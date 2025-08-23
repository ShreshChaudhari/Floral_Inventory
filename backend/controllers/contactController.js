// const asyncHandler = require("express-async-handler");
// const User = require("../models/userModel");
// const sendEmail = require("../utils/sendEmail");

// const contactUs = asyncHandler(async (req, res) => {
//   const { subject, message } = req.body;
//   const user = await User.findById(req.user._id);

//   if (!user) {
//     res.status(400);
//     throw new Error("User not found, please signup");
//   }

//   //   Validation
//   if (!subject || !message) {
//     res.status(400);
//     throw new Error("Please add subject and message");
//   }

//   const send_to = process.env.EMAIL_USER;
//   const sent_from = process.env.EMAIL_USER;
//   const reply_to = user.email;
//   try {
//     await sendEmail(subject, message, send_to, sent_from, reply_to);
//     res.status(200).json({ success: true, message: "Email Sent" });
//   } catch (error) {
//     res.status(500);
//     throw new Error("Email not sent, please try again");
//   }
// });

// module.exports = {
//   contactUs,
//};


const asyncHandler = require("express-async-handler");
const User = require("../models/userModel");

const nodemailer = require('nodemailer');

const contactUs = asyncHandler(async (req, res) => {

  const { subject,  message } = req.body;
    const user = await User.findById(req.user._id);
    console.log("user is ",user)
    
  if (!user) {
    res.status(400);
    throw new Error("User not found, please signup");
  }

  //   Validation
  if (!subject || !message) {
    res.status(400);
    throw new Error("Please add subject and message");
  }

  try{

      // Create a transporter to send email
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
      auth: {
        user: 'YOUREMAIL@gmail.com', // your email address
        pass: 'ermvhadswkwzayzw' // your email password
      }
    });

    // Create email message
    const mailOptions = {
      from: user.email,
      to: 'YOUREMAIL@gmail.com', // your email address
      subject: `Floral inventory app message ${subject}`,
      text: message
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: 'Failed to send email' });
  }
});


module.exports = {
  contactUs,
};