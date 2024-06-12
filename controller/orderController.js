import orderModel from "../models/orderModel.js";

import Razorpay from "razorpay";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config();



// create order
const createOrder = async (req, res) => {
    try {
      const {  userId,amount, name,phone, propertyId, startDate, endDate } = req.body;
  
      // Ensure response object contains required fields
      
  console.log(req.body);
   
    const order=    new orderModel({
          amount,
          name,
          propertyId,
          startDate,
          endDate,
          phone,
          userId
        });

        await order.save()
        return res.status(200).json({data:order})

  
       
    } catch (error) {
      console.error("Error in verifyOrder:", error);
      return res.status(500).json({ message: "Internal server error" });
    }
  };



  // view all booking by userId

  const orderUserById=async(req,res)=>{
    try {
        const {id}=req.params
        const orderDeatails=await orderModel.find({userId:id})
        if (orderDeatails) {
            return res.staus(200).json({data:orderDeatails})
            
        }else{
            return res.staus(400).json({message:'No data'})
        }
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:'Internal server error'})
        
    }
  }

// all order list for admin
const allOrders=async(req,res)=>{
    try {
        const orders=await orderModel.find().populate({
            path:'userId',
            select: "name",
        }).populate('propertyId')
        if (orders) {
          return  res.status(200).json({data:orders})
            
        }else{
            return  res.status(400).json({message:'No data'})
        }
        
    } catch (error) {
        
    }
}
export {  createOrder,orderUserById }