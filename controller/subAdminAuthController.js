import userModel from "../models/user/adminpanleUser.js";
import sanitize from "mongo-sanitize";

//import { sendActivationEmail } from "../utilitis/sendActivationEmail.js";
import generateToken from "../utilitis/genrateToken.js";

//subadmin register
const subAdminRegister = async (req, res) => {
    try {
        const { subAdminEmail, password,roleId } = req.body;

        if (!subAdminEmail || !password) {
            return res.status(400).json({ message: 'Please fill all fields' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(subAdminEmail)) {
            return res.status(401).json({ message: 'Invalid email format' });
        }

        // Validate password complexity
        const passwordRegex = /^(?=.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;
        if (!passwordRegex.test(password)) {
            return res.status(401).json({ message: 'Password should be at least 8 characters long and contain at least one uppercase letter, one lowercase letter, one digit, and one special character.' });
        }

        const existingSubAdmin = await userModel.findOne({ userEmail: subAdminEmail });
        if (existingSubAdmin) {
            return res.status(400).json({ message: 'Admin already exists' });
        }

        const subAdminData = new userModel({
            userEmail: sanitize(subAdminEmail),
            password: sanitize(password),
            roleId:sanitize(roleId)
        });

        await subAdminData.save();

        const token = generateToken(subAdminData._id);

        return res.status(200).json({
            _id: subAdminData._id,
            adminEmail: subAdminData.userEmail,
            token,
        });
    } catch (error) {
        return res.status(500).json({ message: 'Internal server error' });
    }
};


//subadmin login
const subAdminLogin = async (req, res) => {
    try {
        const { subAdminEmail, password } = req.body;
        if (!subAdminEmail || !password) {
            return res.status(400).json({ message: 'Please fill all field' });
        }

        const subAdmin = await userModel.findOne({ userEmail: subAdminEmail });
        if (!subAdmin) {
            return res.status(401).json({ message: 'User not found' });
        }

        if (subAdmin && (await subAdmin.matchPassword(password))) {
            const token = generateToken(subAdmin._id);
            return res.status(200).json({
                _id: subAdmin?._id,

                email: subAdmin?.userEmail,
                token
            });
        } else {
            return res.status(401).json({ message: 'Invalid email or password' });
        }

    } catch (error) {

        console.log(error);
        return res.status(500).json({ message: error.message });
    }
};
export { subAdminRegister, subAdminLogin }


