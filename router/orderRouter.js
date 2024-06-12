import { createOrder } from "../controller/orderController.js";
import express from 'express'

const orderRouter=express.Router()



/* payment  verify*/
orderRouter.post("/add_order", createOrder);
/* payment verify*/

export default orderRouter