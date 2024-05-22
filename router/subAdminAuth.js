import express from 'express'
import { subAdminLogin, subAdminRegister } from '../controller/subAdminAuthController.js'

const subAdminRouter = express.Router()
//register sub admin
subAdminRouter.post('/register', subAdminRegister)


//login sub admin

subAdminRouter.post('/login', subAdminLogin)

export default subAdminRouter