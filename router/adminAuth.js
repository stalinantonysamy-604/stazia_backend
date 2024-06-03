import {
  adminLogin,
  adminRegister,
  adminforgetPassword,
  adminverifyForgetPassword,
  adminnewPassword,
} from "../controller/adminAuthController.js";

import express from 'express'

const adminLoginRouter=express.Router()

//register admin
adminLoginRouter.post('/register',adminRegister)


//login admin
adminLoginRouter.post('/login',adminLogin)


//register admin


/* user forgetpassord*/
adminLoginRouter
  .post("/forgot_password", adminforgetPassword);

/* user forgetpassord*/

/* user verifyForgetPassword*/
adminLoginRouter
  .post("/verify_otp", adminverifyForgetPassword);

/* user verifyForgetPassword*/

/* user new password*/
adminLoginRouter
  .put("/newpassword", adminnewPassword);

export default adminLoginRouter