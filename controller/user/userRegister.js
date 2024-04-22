//import user model
import userModel from "../../models/user/userModel.js";

//mongo-sanitize for avoid sqlinjection
import sanitize from 'mongo-sanitize';




// import token genarator
import generateToken from "../../utilitis/genrateToken.js";




//***********user register ************//

const userRgiser = async (req, res) => {
    try {

        // Check if any required field is missing
        const { userName, userEmail, password, confirmPassword } = req.body
        if (!userName || !userEmail  || !password || !confirmPassword) {
            return res.status(401).json({ message: 'Please fill all fields' });

        }


        const userExists = await userModel.findOne({ userEmail });
      


        if (userExists) {
            return res.status(409).json({ message: "User already exists" });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(userEmail)) {
            return res.status(401).json({ message: 'Invalid email format' });
        }

        // Validate phone number format (assuming a simple validation for 10 digits)
       // if (!/^\d{10}$/.test(userPhone)) {
           // return res.status(401).json({ message: 'Invalid phone number format' });
     //   }

        // Validate password length
        const passwordRegex = /^(?=.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;
        if (!passwordRegex.test(password)) {
            return res.status(401).json({ message: 'Password should be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one digit, and one special character.' });
        }

        // Check if password and confirmPassword match
        if (password !== confirmPassword) {
            return res.status(401).json({ message: 'Passwords do not match' });
        }



        const userData = await userModel.create({
            userName: sanitize(userName),
            userEmail: sanitize(userEmail),
           // userPhone: sanitize(userPhone),
            password: sanitize(password),
        });

        const token = generateToken(userData._id);
        return res.status(200).json({
            _id: userData?._id,
            name: userData?.userName,
            email: userData?.userEmail,
           // phone: userData?.userPhone,

            token,
        });





    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "An error occurred" });
    }
}


//***********user register ************//





export {
    userRgiser,

}