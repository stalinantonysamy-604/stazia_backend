import express from 'express'

const router = express()
import { protectadmin } from '../middleware/protect.js';

import {createMenu,getAllMenu, getAllrolebaseMenu, getAllrolebaseMenu_two} from "../controller/menuController.js"

router.post("/createMenu",createMenu)
router.get("/getAllMenu",getAllMenu)
router.get("/getAllrolebaseMenu", protectadmin, getAllrolebaseMenu);
router.get("/getAllrolebaseMenu_two/:roleid", protectadmin, getAllrolebaseMenu_two);

export default router