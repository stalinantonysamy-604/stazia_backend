//import user model
import userModel from "../../models/user/userModel.js";
import jwt from "jsonwebtoken";
// import mailSender

import { sendMail } from "../../utilitis/mailSender.js";

import bcrypt from 'bcryptjs'


const forgetData = {
   
    userEmail: ''
};


//***********user forgetPassword ************//

const forgetPassword = async (req, res) => {
   
    try {
    
       
        const { userEmail } = req.body;
       
        const userExists = await userModel.findOne({ userEmail });
       
        if (userExists) {


            if (userExists && userExists.account_type != "0") {
                              return res
                                .status(400)
                                .json({
                                  message: "User not exits with this email",
                                });

            } else {
                
               const token = jwt.sign({ userEmail }, process.env.JWT_SECRET, {
                 expiresIn: "10m",
               });

               const otp = await sendMail(userEmail, token);
               console.log(otp, "otp");
               if (!otp) {
                 return res
                   .status(500)
                   .json({
                     message:
                       "You have exceeded the maximum email limit for today.",
                   });
               }

              await userModel.updateOne({ userEmail }, { userOtp: otp });

            //   forgetData.userEmail = userEmail;
              return res.status(200).json({ message: "Otp sent successfully" });
            }
        } else {
            return res.status(400).json({ message: "Email is not correct Please check your Email " });
        }
    } catch (error) {

        console.log(error);
        return res.status(500).json({ message: error.message })
    }
};

//***********user forgetPassword ************//

//***********user verify otp ************//

const verifyForgetPassword = async (req, res) => {
    try {
        const { otp } = req.body;
        console.log(otp);
        const userOtp = Number(otp.join('')); // Concatenate the array elements and convert to a number

        const userData = await userModel.findOne({ userOtp }); // Using findOne to find a single document

        if (userData) {
            // If userData exists, the OTP is correct
            return res.status(200).json({ message: "success" });
        } else {
            // If userData is null, the OTP is incorrect
            return res.status(400).json({ message: "Invalid OTP. Please try again." });
        }
    } catch (error) {
        console.error("Error occurred:", error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

//***********user verify otp ************//
//***********user new password ************//
const newPassword = async (req, res) => {
 try {
   const { token } = req.body;
   console.log(req.body.password);
   const decoded = jwt.verify(token, process.env.JWT_SECRET);
   const { userEmail } = decoded;
   const { password } = req.body;

   userModel.findOne({ userEmail }).then((user) => {
     const saltRounds = 10; // You can adjust the number of salt rounds as needed
     bcrypt.hash(password, saltRounds, async (err, hash) => {
       if (err) {
         return res.status(500).send({
           message:
             err.message || "Some error occurred while hashing the password",
         });
       }

       try {
         const updatedUser = await userModel.findOneAndUpdate(
           { userEmail },
           { password: hash },
           { returnOriginal: false } // Ensure to get the updated document
         );

         if (!updatedUser) {
           return res.status(404).send({
             message: `Cannot update user with ID: ${userEmail}. User not found.`,
           });
         }

         await EmailHistory.deleteMany({ userEmail });
         return res.status(200).json({
           message: "Successfully updated password and deleted OTP",
         });
       } catch (error) {
         console.log(error);
         return res
           .status(500)
           .json({ message: "Error updating user information" });
       }
     });
   });
 } catch (error) {
   console.log(error);
   return res.status(500).send({ message: "An error occurred" });
 }
};


const changePassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { oldPassword, newPassword } = req.body;

    if (!oldPassword || !newPassword) {
      return res
        .status(400)
        .json({ message: "Old password and new password are required" });
    }

    const user = await userModel.findById(id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid old password" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(newPassword, salt);

    user.password = hashedPassword;
    await user.save();

    return res.status(200).json({ message: "Password changed successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
//***********user new password ************//



export { forgetPassword, newPassword, verifyForgetPassword, changePassword };