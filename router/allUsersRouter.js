import { allSubAdmin, allUsers,allSellers } from "../controller/user/allUsers.js";
import express from 'express'
const router=express.Router()

router.get('/all_user',allUsers)

router.get('/all_subadmin',allSubAdmin)
router.get("/all_seller", allSellers);


export default router