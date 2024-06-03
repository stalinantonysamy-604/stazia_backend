import nodemailer from "nodemailer";
import dotenv from "dotenv";
import EmailHistory from "../models/adminemailHistory.js";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.user,
    pass: process.env.pass,
  },
});

const sendMail = async (userMail, token) => {
  // Encode the token
  const url = `${process.env.ADMIN_BASE_URL}/new-password/?token=${token}`;

  try {
    // Get the start and end of today
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const endOfToday = new Date();
    endOfToday.setHours(new Date().getHours() + 2);
    // Save email sending history

    const emailCount = await EmailHistory.countDocuments({
      userEmail: userMail,
      date: { $gte: startOfToday, $lte: endOfToday },
    });
    console.log(emailCount, "emailcount");

    if (emailCount >= 2) {
      return false;
    }

    const mailOptions = {
      from: process.env.user,
      to: userMail,
      subject: "Reset Password",
      html: `<p>Click <a href="${url}">here</a> to activate your account.</p>`,
    };

    // Send email
    await transporter.sendMail(mailOptions);
    await EmailHistory.create({ userEmail: userMail, date: new Date() });

    return true; // Email sent successfully
  } catch (error) {
    console.error("Error sending activation email:", error);
    throw error; // Propagate the error to the caller
  }
};

export { sendMail };
