import express from 'express'

const router = express()
import { protectadmin } from '../middleware/protect.js';

import {createMenu,getAllMenu, getAllrolebaseMenu} from "../controller/menuController.js"

router.post("/createMenu",createMenu)
router.get("/getAllMenu",getAllMenu)
router.get("/getAllrolebaseMenu", protectadmin, getAllrolebaseMenu);

export default router