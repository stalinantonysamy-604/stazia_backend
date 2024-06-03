
import EmailHistory from "../models/adminemailHistory.js";
import nodemailer from "nodemailer";
import crypto from 'crypto'
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.user,
    pass: process.env.pass,
  },
});
const sendMail = async(userMail, res) => {

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const endOfToday = new Date();
  endOfToday.setHours(1, 59, 59, 999);

  const emailCount = await EmailHistory.countDocuments({
    userEmail: userMail,
    date: { $gte: startOfToday, $lte: endOfToday },
  });

  if (emailCount >= 2) {
    return false;
  }

  await EmailHistory.create({ userEmail: userMail, date: new Date() });
  const otp = Math.floor(Math.random() * 10000); // Generates a number from 0 to 9999
  // Ensuring the OTP is zero-padded to be 4 digits long
  const otpString = otp.toString().padStart(4, '0');

  
  const globalData = otpString;

  // Store the OTP in localStorage with a key

  const mailOptions = {
    from: "staycia2024@gmail.com",
    to: userMail, // Use the parameter userMail
    subject: "Reset Password",
    html:
      "<h3>OTP for account verification is </h3>" +
      "<h1 style='font-weight:bold;'>" +
      otpString +
      "</h1>",
    text: "That was easy!",
  };

  transporter.sendMail(mailOptions, function (error) {
    if (error) {
      console.error(error);
      res.status(500).json({ message: "Email sending failed" }); // Handle the error
    } else {
     res.status(200).json({ message: "Email sent successfully" }); // Send a success response
    }
  });
  return globalData;
};
export { sendMail };