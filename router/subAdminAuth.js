import express from 'express'
import { subAdminLogin, subAdminRegister,subAdminEdit, subAdminDisableEnable } from '../controller/subAdminAuthController.js'

const subAdminRouter = express.Router()
//register sub admin
subAdminRouter.post('/register', subAdminRegister)


//login sub admin

subAdminRouter.post('/login', subAdminLogin)

//edit sub admin

subAdminRouter.put('/edit_sub_admin/:id', subAdminEdit)

//enable disable sub admin

subAdminRouter.put('/disable_enable_sub_admin/:id', subAdminDisableEnable)

export default subAdminRouter