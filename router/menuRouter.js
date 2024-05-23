import express from 'express'

const router = express()
// import { protect } from '../middleware/protect.js';

import {createMenu,getAllMenu} from "../controller/menuController.js"

router.post("/createMenu",createMenu)
router.get("/getAllMenu",getAllMenu)

export default router