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
import { userProfile } from '../../controller/user/userProfile.js';
import { protect } from '../../middleware/protect.js';

const userRouer = express.Router();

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
userRouer.put("/changePassword/:id", changePassword);



/* user new password*/


/* user Profile*/

userRouer.get('/user_profile/:id', protect, userProfile)


/* user Profile*/






export default userRouer