//import user model
import userModel from "../../models/user/userModel.js";


// import token genarator
import generateToken from "../../utilitis/genrateToken.js";

//***********user login ************//

const userLogin = async (req, res) => {
    const { userEmail, password } = req.body;
console.log(req.body);
    if (!userEmail||!password) {
        return res.status(400).json({message:'Please fill all field'})
        
    }

    try {
        const user = await userModel
            .findOne({ userEmail })
           console.log(user,"user");

        // Use UserModel instead of userModel

        if (!user) {
            return res.status(401).json({ message: "User not logged in  " }); // Use return here to exit the function after sending the response
        }
         

        // To checking user is block or unblock
        if (user.isBlocked==true) {
            return res.status(401).json({ message: " User is Blocked" });
            
        }
       

        if (user && (await user.matchPassword(password))) {
            const token = generateToken(user._id);

            return res.json({
                _id: user._id,
                name: user.userName,
                phone: user.userPhone,
                email: user.userEmail,
                isBlocked: user.isBlocked,
                token,
            });
        } else {
            return res.status(401).json({ message: "Invalid email or password" });
        }
    } catch (error) {
        return res.status(500).json({ message: "Internal Server Error" });
    }
};

//***********user login ************//

export {userLogin}
