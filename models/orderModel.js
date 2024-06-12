import { Schema,model } from "mongoose";

const orderSchema=new Schema({
    userId:{
        type: Schema.Types.ObjectId,
        ref: "users",
        required: true

    },
    name:{
        type: String,
      
        required: true
    },
    propertyId:{
        type: Schema.Types.ObjectId,
        ref: "lands",
        required: true
    },
    startDate:{
        type: Date,
        required: true

    },
    endDate:{
        type: Date,
        required: true
    },
    amount:{
        type: Number,
        required: true
    },
    phone:{
        type: Number,
        required: true
        
    },
    
    createdAt: {
        type: Date,
        required: true,
        default: Date.now,
      },
},{ timestamps: true })


const orderModel = model(
    "orders",
    orderSchema
  );
  export default orderModel;