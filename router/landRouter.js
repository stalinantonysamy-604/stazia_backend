import express from 'express'
const landRouter=express()
import { addLand, findAllLand, findAllLandById } from '../controller/landController.js'

//add land router
landRouter.post('/add_land',addLand)
//add land router


//find all lands

landRouter.get('/find_land',findAllLand)
//find all lands

//find land by id

landRouter.get('/find_land_user/:id',findAllLandById)


//find land by id


export default landRouter