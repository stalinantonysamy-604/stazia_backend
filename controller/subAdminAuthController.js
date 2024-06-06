import userModel from "../models/user/adminpanleUser.js";
import sanitize from "mongo-sanitize";
import bcrypt from "bcryptjs";

//import { sendActivationEmail } from "../utilitis/sendActivationEmail.js";
import generateToken from "../utilitis/genrateToken.js";

//subadmin register
const subAdminRegister = async (req, res) => {
    try {
        const { subAdminEmail, password,roleId } = req.body;

        if (!subAdminEmail || !password || !roleId) {
            return res.status(400).json({ message: 'Please fill all fields' });
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(subAdminEmail)) {
            return res.status(401).json({ message: 'Invalid email format' });
        }

       

        const existingSubAdmin = await userModel.findOne({ userEmail: subAdminEmail });
        if (existingSubAdmin) {
            return res.status(409).json({ message: 'Sub Admin already exists' });
        }

        const subAdminData = new userModel({
            userEmail: sanitize(subAdminEmail),
            password: sanitize(await bcrypt.hash(password, 10),),
            roleId:sanitize(roleId)
        });

        await subAdminData.save();

        const token = generateToken(subAdminData._id);

        return res.status(200).json({
            _id: subAdminData._id,
            email: subAdminData.userEmail,
            token,
        });
    } catch (error) {
        console.log(error);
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
        let ispassword = await bcrypt.compare(password,subAdmin.password);

        if (ispassword) {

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

const subAdminEdit = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(req.body,"lili");
        const {  subAdminEmail,roleId } = req.body;
    
        const updatedUser = await userModel.findByIdAndUpdate(
          id,
          {
            
            userEmail: subAdminEmail,
            roleId:roleId
            
          },
          { new: true, runValidators: true }
        );
    
        if (!updatedUser) {
          return res.status(404).json({ message: "No user found" });
        }
    
        return res
          .status(200)
          .json({ message: "User updated successfully", data: updatedUser });
      } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
      }

}

const subAdminDisableEnable=async(req,res)=>{
    const { id } = req.params
    try {
        const exists = await userModel.findById(id)
        if (exists) {
            const enable_disable = await userModel.findByIdAndUpdate(
                { _id: id },
                { isActive: !exists.isActive },
                { new: true })
            res.status(200).json({
                message: "success",
                data: enable_disable
            })
        }
        else {
            res.status(400).json({
                message: "not exists"
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}




export { subAdminRegister, subAdminLogin, subAdminEdit, subAdminDisableEnable }


