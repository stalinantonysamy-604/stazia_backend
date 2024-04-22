import express from 'express'
//import userRegister controller
import { userRgiser } from '../../controller/user/userRegister.js'
import { userLogin } from '../../controller/user/userLogin.js';
import { forgetPassword, newPassword, verifyForgetPassword } from '../../controller/user/forgotPassword.js';
import { userProfile } from '../../controller/user/userProfile.js';
import { protect } from '../../middleware/protect.js';

const userRouer = express.Router();

/*user register*/
userRouer.post("/register", userRgiser);
/*user register*/




/*user login */
userRouer.post("/login", userLogin);
/*user login */


/* user forgetpassord*/
userRouer.post('/forgot_password',forgetPassword)

/* user forgetpassord*/

/* user verifyForgetPassword*/
userRouer.post('/verify_otp',verifyForgetPassword)

/* user verifyForgetPassword*/

/* user new password*/
userRouer.put('/newpassword',newPassword)

/* user new password*/


/* user Profile*/

userRouer.get('/user_profile/:id',protect,userProfile)


/* user Profile*/






export default userRouer