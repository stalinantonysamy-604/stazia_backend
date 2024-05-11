import express from 'express'
const landRouter=express()
import { addLand, findAllLand, findAllLandById,findAllLandByUserId } from '../controller/landController.js'

//add land router
landRouter.post('/add_land',addLand)
//add land router


//find all lands

landRouter.get('/find_land',findAllLand)
//find all lands

//find land user by id

landRouter.get('/find_land_user/:id',findAllLandByUserId)


//find land by user  id


//find land  by id

landRouter.get('/find_one_land/:id',findAllLandById)


//find land by   id



export default landRouter