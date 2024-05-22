import { adminLogin, adminRegister } from "../controller/adminAuthController.js";

import express from 'express'

const adminLoginRouter=express.Router()

//register admin
adminLoginRouter.post('/register',adminRegister)


//login admin
adminLoginRouter.post('/login',adminLogin)


//register admin

adminLoginRouter.posr

export default adminLoginRouter