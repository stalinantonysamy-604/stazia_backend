import { allSubAdmin, allUsers } from "../controller/user/allUsers.js";
import express from 'express'
const router=express.Router()

router.get('/all_user',allUsers)

router.get('/all_subadmin',allSubAdmin)


export default router