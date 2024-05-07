import express from 'express'
import {addAcces,viewAcces,updateAccess} from '../controller/accessController.js'

const accessRouter=express.Router()

accessRouter.post('/add_access',addAcces)

accessRouter.get('/get_access',viewAcces)

accessRouter.put('/update_access/:id',updateAccess)

export default accessRouter