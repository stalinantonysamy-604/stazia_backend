import mongoose from "mongoose";

const category = new mongoose.Schema({
    categoryName:{
        type:String
    },
    isActive:{
        type:Boolean,
        default:true
    },
    isDelete:{
        type:Boolean,
        default:false
    }
}, {timestamps:true})

const Contact = mongoose.model("contactCategory",category)

export default Contact