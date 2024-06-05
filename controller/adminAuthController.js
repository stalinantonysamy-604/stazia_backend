// import token genarator
import generateToken from "../utilitis/genrateToken.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
  
//admin Login

import userModel from "../models/user/adminpanleUser.js";
import { sendMail } from "../utilitis/adminmailSender.js";
import EmailHistory from "../models/adminemailHistory.js"

// admin register

const adminRegister = async (req, res) => {
    try {
        const { adminEmail, password } = req.body;

        if (!adminEmail || !password) {
            return res.status(400).json({ message: 'Please fill all fields' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(adminEmail)) {
            return res.status(401).json({ message: 'Invalid email format' });
        }

        // Validate password complexity
        const passwordRegex = /^(?=.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;
        if (!passwordRegex.test(password)) {
            return res.status(401).json({ message: 'Password should be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one digit, and one special character.' });
        }

        const existingAdmin = await userModel.findOne({ userEmail: adminEmail });
        if (existingAdmin) {
            return res.status(400).json({ message: 'Admin already exists' });
        }

        const adminData = new userModel({
            userEmail: adminEmail,
            password,
            roleId: '6629fff5cb93e7d267d887d7',
        });
        

        await adminData.save();

        const token = generateToken(adminData._id);

        return res.status(200).json({
            _id: adminData._id,
            adminEmail: adminData.userEmail,
            token,
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};




//***********admin login ************//
const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "Please fill all field" });
  }

  try {
    const user = await userModel.findOne({ userEmail: email });

    // Use UserModel instead of userModel

    if (!user) {
      return res.status(401).json({ message: "Invalid Email " }); // Use return here to exit the function after sending the response
    }

    // To checking user is block or unblock
    if (user.isBlocked == true) {
      return res.status(401).json({ message: " User is Blocked" });
    }

    let ispassword = await bcrypt.compare(password, user.password);
    if (ispassword) {
      const token = generateToken(user._id);

      return res.json({
        _id: user._id,
        name: user.name,
        //phone: user.userPhone,
        adminEmail: user.userEmail,
        isBlocked: user.isBlocked,
        token,
      });
    } else {
      return res.status(401).json({ message: "Invalid  password" });
    }
  } catch (error) {
    return res.status(500).json({ message: "Internal Server Error" });
  }
};




const adminforgetPassword = async (req, res) => {
  try {
    const { userEmail } = req.body;

    const userExists = await userModel.findOne({ userEmail });
    console.log(userEmail,"djhf", userExists);

    if (userExists) {
      // if (userExists && userExists.account_type != "0") {
      //   return res.status(400).json({
      //     message: "User not exits with this email",
      //   });
      // } else {
      
               const token = jwt.sign({ userEmail }, process.env.JWT_SECRET, {
                 expiresIn: "10m",
               });

               const otp = await sendMail(userEmail, token);
               console.log(otp, "otp");
               if (!otp) {
                 return res.status(500).json({
                   message:
                     "You have exceeded the maximum email limit for today.",
                 });
               }

        await userModel.updateOne({ userEmail }, { userOtp: otp });

        // forgetData.userEmail = userEmail;
        return res.status(200).json({ message: "Otp sent successfully" });
      }
  // }
     else {
      return res
        .status(400)
        .json({ message: "Email is not correct Please check your Email " });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

//***********user forgetPassword ************//

//***********user verify otp ************//

const adminverifyForgetPassword = async (req, res) => {
  try {
    const { otp } = req.body;
    console.log(otp);
    const userOtp = Number(otp.join("")); // Concatenate the array elements and convert to a number

    const userData = await userModel.findOne({ userOtp }); // Using findOne to find a single document

    if (userData) {
      // If userData exists, the OTP is correct
      return res.status(200).json({ message: "success" });
    } else {
      // If userData is null, the OTP is incorrect
      return res
        .status(400)
        .json({ message: "Invalid OTP. Please try again." });
    }
  } catch (error) {
    console.error("Error occurred:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

//***********user verify otp ************//
//***********user new password ************//
const adminnewPassword = async (req, res) => {
  
try {
  const { token } = req.body.password;
  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const { userEmail } = decoded;
  const { password} = req.body.password;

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

const adminchangePassword = async (req, res) => {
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

const userProfile = async (req, res) => {
  try {
    const { id } = req.params;

    const userData = await userModel.findById(id).exec();
    if (userData) {
      return res.status(200).json({ data: userData });
    } else {
      return res.status(401).json({ message: "No user Data" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

const userProfileUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, profile_pic } = req.body;

    const updatedUser = await userModel.findByIdAndUpdate(
      id,
      {
        name,
        userEmail: email,
        profile_pic,
      },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "No user found" });
    }

    return res
      .status(200)
      .json({ message: "User updated successfully", user: updatedUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
//export    
export {
  adminLogin,
  adminRegister,
  adminforgetPassword,
  adminverifyForgetPassword,
  adminnewPassword,
  adminchangePassword,
  userProfile,
  userProfileUpdate,
};