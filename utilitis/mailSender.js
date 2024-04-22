
import nodemailer from "nodemailer";
import crypto from 'crypto'
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.user,
    pass: process.env.pass,
  },
});
const sendMail = (userMail, res) => {
  const otp = Math.floor(Math.random() * 10000); // Generates a number from 0 to 9999
  // Ensuring the OTP is zero-padded to be 4 digits long
  const otpString = otp.toString().padStart(4, '0');

  
  const globalData = otpString;

  // Store the OTP in localStorage with a key

  const mailOptions = {
    from: "muhzinsidhiq333@gmail.com",
    to: userMail, // Use the parameter userMail
    subject: "Sending Email using Node.js",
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