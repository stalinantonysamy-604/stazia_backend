//import user model
import userModel from "../../models/user/userModel.js";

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
              const otp = sendMail(userEmail, res);

              await userModel.updateOne({ userEmail }, { userOtp: otp });

              forgetData.userEmail = userEmail;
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
        console.log("ll");
        const userEmail = forgetData.userEmail
        console.log(forgetData);
        const { password } = req.body;
        userModel.findOne({ userEmail }).then((user) => {
            const saltRounds = 10; // You can adjust the number of salt rounds as needed
            bcrypt.hash(password, saltRounds, (err, hash) => {
                if (err) {
                    res.status(500).send({
                        message: err.message || "Some error occurred while hashing the password",
                    });
                } else {
                    userModel
                        .findOneAndUpdate(
                            { userEmail },
                            { password: hash, $unset: { userOtp: "" } }, // Unset userOtp field
                            { returnOriginal: false } // Ensure to get the updated document
                        )
                        .then((updatedUser) => {
                            if (!updatedUser) {
                                res.status(404).send({
                                    message: `Cannot update user with ID: ${userEmail}. User not found.`,
                                });
                            } else {
                                res.status(200).json({
                                    message: "Successfully updated password and deleted OTP",
                                });
                            }
                        })
                        .catch((err) => {
                            console.log(err);
                            res.status(500).json({ message: "Error updating user information" });
                        });
                }
            });
        });
        
        
    } catch (error) {
        console.log(error);
        // Handle other errors if needed
        res.status(500).send({ message: "An error occurred" });
    }
};

//***********user new password ************//



export {
    forgetPassword,
    newPassword,
    verifyForgetPassword
}