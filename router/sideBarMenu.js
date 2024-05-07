import { addSideBarMenu, findAllsideBar, viewSideBar,editSideBar } from "../controller/menuBarController.js";
import express from 'express'

const menu=express.Router()

menu.post('/add_menu',addSideBarMenu)

menu.get('/find_menu/:id',viewSideBar)

menu.get('/find_all_menu',findAllsideBar)

menu.put('/edit_menu/:id',editSideBar)






export default menu

