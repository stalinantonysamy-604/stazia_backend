import { getAllContactDetails,createContact } from "../controller/contactController.js";

import express from 'express'

const contactRouter=express.Router()

//add contact form in client

contactRouter.post('/add_contact',createContact)
//add contact form for client\


//get contact table in admin

contactRouter.get('/get_contact',getAllContactDetails)
//get contact table in admin

export default contactRouter