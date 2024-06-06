//import user model
import userModel from "../../models/user/userModel.js";

import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs';
import sanitize from 'mongo-sanitize';
// import token genarator
import generateToken from "../../utilitis/genrateToken.js";
import axios from "axios";

//***********user login ************//

const userLogin = async (req, res) => {
    const { userEmail, password } = req.body;
 
    if (!userEmail || !password) {
       
        return res.status(400).json({ message: 'Please fill all field' })

    }
    
    try {
        const user = await userModel
            .findOne({ userEmail })
        

        // Use UserModel instead of userModel

        if (!user) {
            return res.status(401).json({ message: "Invalid Email " }); // Use return here to exit the function after sending the response
        }


        // To checking user is block or unblock
        if (user.isActive == false) {
            return res.status(401).json({ message: " User is Blocked" });

        }


        let ispassword = await bcrypt.compare(password,user.password);
        if (ispassword) {
          const token = generateToken(user._id);

          return res.json({
            _id: user._id,
            name: user.name,
            //phone: user.userPhone,
            email: user.userEmail,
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

//***********user login ************//




//***********user google login ************//


const userGoogleLogin = async (req, res) => {
    try {



        const { idToken } = req.body;


        const decodedToken = jwt.decode(idToken);


        const { name, email, jti } = decodedToken;


        const emailfind = await userModel.findOne({ userEmail: email });

        if (emailfind) {

            if (emailfind && emailfind.account_type != "0") {
                if (emailfind?.isActive == false) {
                    return res.status(401).json({ message: " User is Blocked" });
        
                }
                
            const existingUser = emailfind;

            const token = generateToken(existingUser?._id);

            return res.status(200).json({
              _id: existingUser?._id,
              name: existingUser?.name,
              email: existingUser?.email,
             // phone: existingUser?.phone,

              token,
            });
            }
            else {
               return res.status(401).json({ message: "User is already exits" });
            }
        } else {

            const addUser = await userModel.create({
              name: sanitize(name),
              userEmail: sanitize(email),
              jti: sanitize(jti),
              roleId: sanitize("664b117314fe144c076865a0"),
              account_type:"1"
            });



            const token = generateToken(addUser._id);
            return res.status(200).json({
                _id: addUser?._id,
                name: addUser?.name,
                email: addUser?.email,
                phone: addUser?.phone,
                tagged: addUser?.tagged,
                token,
            });
        }
    } catch (error) {
        console.log(error);
        res.status(400).json(error);
    }
};


//***********user facebook login ************//

const facebookLogin = async (req, res) => {
    try {

        const { userId, accessToken } = req.body;
        if (!userId || userId == '' || !accessToken || accessToken == '') {
            return res.status(400).json({ message: "userId and accessToken are required" });
        }
        let { data } = await getUserByFacebookIdAndAccessToken(accessToken, userId);
        //check if user exist

        var user = await userModel.findOne({ facebookId: data.id });

        if (user) {
            const token = generateToken(user?._id);

            return res.status(200).json({
                _id: user?._id,
                name: user?.name,
                email: user?.email,
                phone: user?.phone,

                token,
            });
        }
        else {
            user = await userModel.create({
                userName: data.name,
                userEmail: data.email,
                facebookId: data.id
            })
            const token = generateToken(user._id);
            return res.status(200).json({
                _id: user?._id,
                name: user?.name,
                email: user?.email,


                token,
            });

        }

    } catch (error) {
        // Handle error appropriately, you can log it or send an error response
        console.error(error);
        res.status(500).json({ message: "Internal server error" });
    }
}

let getUserByFacebookIdAndAccessToken = (accessToken, userId) => {
    let urlGraphFacebook = `https://graph.facebook.com/v2.11/${userId}?fields=id,name,email&access_token=${accessToken}`;
    let result = axios.get(urlGraphFacebook);
    return result;
}


export { userLogin, userGoogleLogin, facebookLogin }
