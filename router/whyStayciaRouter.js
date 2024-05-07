import { addWhystaycia, findStaycia, findOneStaycia, editWhyStaycia, updateStatus } from "../controller/whyStayciaController.js";

import express from 'express'

const whyStayciaRouter = express.Router()

//add whystaycia

whyStayciaRouter.post('/add_whystaycia', addWhystaycia)


//find why staycia
whyStayciaRouter.get('/find_whystaycia', findStaycia)


//find one why staycia
whyStayciaRouter.get('/find_one_whystaycia/:id', findOneStaycia)

//edit why staycia
whyStayciaRouter.put('/edit_whystaycia/:id', editWhyStaycia)


//status update
whyStayciaRouter.patch('/udate_whystaycia/:id', updateStatus)

export default whyStayciaRouter