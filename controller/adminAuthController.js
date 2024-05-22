// import token genarator
import generateToken from "../utilitis/genrateToken.js";

//admin Login

import userModel from "../models/user/userModel.js";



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
    try {

        const { email, password } = req.body
        if (!email || !password) {

            return res.status(400).json({ message: 'Please fill all field' })


        }
        const admin = await userModel.findOne({ userEmail: email });

        if (admin && (await admin.matchPassword(password))) {
            const token = generateToken(admin._id);
            return res.status(200).json({
                _id: admin._id,
                adminEmail: admin.userEmail,
                token,
            });
        } else {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });

    }
}




//export    
export { adminLogin, adminRegister }