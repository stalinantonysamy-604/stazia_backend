//import user model
import userModel from "../../models/user/userModel.js";
import EmailHistory from "../../models/emailHistory.js";

//mongo-sanitize for avoid sqlinjection
import sanitize from 'mongo-sanitize';
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

import { sendActivationEmail } from "../../utilitis/sendActivationEmail.js";


// import token genarator
import generateToken from "../../utilitis/genrateToken.js";




//***********user register ************//

const userRgiser = async (req, res) => {
    try {

        // Check if any required field is missing
        const { name, userEmail, password, confirmPassword } = req.body;
        console.log(req.body,'kk');

        if (!name || !userEmail || !password || !confirmPassword) {
          return res.status(401).json({ message: "Please fill all fields" });
        }
         const existingUser = await userModel.findOne({ userEmail });
         if (existingUser) {
           return res
             .status(400)
             .json({ message: "User already activated or exists." });
         }


       

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userEmail)) {
            return res.status(401).json({ message: 'Invalid email format' });
        }



        // Validate password length
        const passwordRegex = /^(?=.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;
        if (!passwordRegex.test(password)) {
            return res.status(401).json({ message: 'Password should be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one digit, and one special character.' });
        }

        // Check if password and confirmPassword match
        if (password !== confirmPassword) {
            return res.status(401).json({ message: 'Passwords do not match' });
        }



        const token = jwt.sign(
          { name, userEmail, password },
          process.env.JWT_SECRET,
          { expiresIn: "1d" }
        );
        const emailSent = await sendActivationEmail(userEmail, token);
        if (!emailSent) {
            return res.status(500).json({ message: 'You have exceeded the maximum email limit for today.' });
        }

        return res.status(200).json({ message: 'Registration successful! Please check your email to activate your account.' });






    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: error.message });
    }
}


//***********user register ************//



//***********user verify register ************//

const userVerify = async (req, res) => {
    try {
        const { token } = req.query;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const { name, userEmail, password } = decoded;


        const existingUser = await userModel.findOne({ userEmail });
        if (existingUser) {

            return res.status(400).json({ message: 'User already activated or exists.' });
        }

        const userData = new userModel({
          name: sanitize(name),
          userEmail: sanitize(userEmail),
            password: await bcrypt.hash(password, 10),
            roleId: sanitize("664b117314fe144c076865a0"),
        });
        await userData.save()
        await EmailHistory.deleteMany({ userEmail });


        const token1 = generateToken(userData._id);
        return res.status(200).json({
            _id: userData?._id,
            name: userData?.userName,
            email: userData?.userEmail,


            token: token1,
        });


    } catch (e) {
        console.log(e);
        res.status(400).json({ message: e.message });

    }
}




//***********user verify register ************//








export {
    userRgiser,
    userVerify

}