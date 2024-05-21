import { Schema, model } from "mongoose";


const propertyTypeSchema = new Schema(
    {
        propertyType:{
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
    },
    {timestamps:true}
)

// module.exports = mongoose.model("property_type",propertyTypeSchema )

const property_type = model("property_type",propertyTypeSchema )

export default property_type


