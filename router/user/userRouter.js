import express from 'express'
//import userRegister controller
import { userRgiser, userVerify } from '../../controller/user/userRegister.js'
import { userGoogleLogin, userLogin, facebookLogin } from '../../controller/user/userLogin.js';
import {
  forgetPassword,
  newPassword,
  verifyForgetPassword,
  changePassword,
} from "../../controller/user/forgotPassword.js";
import { userProfile, userProfileUpdate,userEnableDisable } from '../../controller/user/userProfile.js';
import { protect } from '../../middleware/protect.js';
import { userDetails } from '../../controller/user/allUsers.js';
const userRouer = express.Router();
import multer from "multer";
import { awsUploadImage } from '../../utilitis/awsUpload.js';
import { u }  from '../../utilitis/configFile.js'

// const upload = multer({ dest: "tmp/" });
const storage = multer.memoryStorage({
  destination: function (req, file, cb) {
    cb(null, "");
  },
});

const upload = multer({
  storage: storage,
});



userRouer.post(
  "/uploaduserProfileImage",
  protect,
  upload.single("userProfile"),
  async (req, res) => {
    // const { originalname, path } = req.file;
    console.log(req.file);
    const bucketName = u.userProfileBucket; // Replace with your S3 bucket name
    // const fileKey = `testingUpload/${originalname}`; // Modify the key as needed, this is the path in the bucket where the image will be stored
    if (!req.file) {
      return res.status(400).json({
        message: "please upload",
      });
    }
    try {
      const imageUrl = await awsUploadImage(bucketName, req.file);
      let restru = {
        url: imageUrl.url.split(".com")[1],
        mediaType: imageUrl.mediaType,
        fieldname: imageUrl.fieldname,
      };
      res.status(200).json({
        data: restru,
      });
    } catch (err) {
      console.error("Error uploading image:", err);
      res.status(500).json({ error: "Failed to upload image to AWS" });
    }
  }
);

/*user register*/
userRouer.post("/register", userRgiser);
/*user register*/


/* user verify register */

userRouer.get("/verify", userVerify);
/* user verify register */






/*user login */
userRouer.post("/login", userLogin);
/*user login */

/*user google login */
userRouer.post("/googlelogin", userGoogleLogin);
/*user google login */

/*user google login */
userRouer.post("/facebook_login", facebookLogin);
/*user google login */



/* user forgetpassord*/
userRouer.post('/forgot_password', forgetPassword)

/* user forgetpassord*/

/* user verifyForgetPassword*/
userRouer.post('/verify_otp', verifyForgetPassword)

/* user verifyForgetPassword*/

/* user new password*/
userRouer.put('/newpassword', newPassword)
userRouer.put("/change_password/:id", changePassword);



/* user new password*/


/* user Profile*/

userRouer.get('/user_profile/:id', userProfile)
userRouer.put("/user_profile_update/:id", userProfileUpdate);


/* user Profile*/

/*user enable disable*/

userRouer.put('/user_enable_disable/:id', userEnableDisable)

/*user enable disable*/

userRouer.get('/user_data/:id',userDetails)




export default userRouer