import { Schema, model } from "mongoose";

const roleSchema=new Schema({
    roleName:{
        type:String,
        required:true
    },
    isActive:{
        type:Boolean,
       // required:true,
       
        default:true,
    }, createdAt: {
        type: Date,
        required: true,
        default: Date.now,
      },
},{ timestamps: true })

const roleModel = model(
    "roles",
    roleSchema
  );
  export default roleModel;