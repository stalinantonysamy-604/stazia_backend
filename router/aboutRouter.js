import express from 'express'
import {createAbout,getAbout,getOneAbout,updateAbout,deleteAbout} from '../controller/aboutController.js'

const aboutRouter=express()

//create about
aboutRouter.post('/add_about',createAbout)

aboutRouter.get('/find_about',getAbout)

aboutRouter.get('/find_oneabout/:id',getOneAbout)

aboutRouter.put('/update_about/:id',updateAbout)

aboutRouter.delete('/delete_about/:id',deleteAbout)
export default aboutRouter