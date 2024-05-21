import { Schema, model } from "mongoose";

const property_Schema = new Schema(
    {
        pwdcheck: { type: String },
        categoryName: {
            type: String
        },
        isActive: {
            type: Boolean,
            default: true
        },
        isDelete:{
            type:Boolean,
            default:false
        }
    },
    { timestamps: true }
)

// module.exports = mongoose.model("property_category",propertyCategory )


const propertyCategory = model(
    "property_category",
    property_Schema
);
export default propertyCategory;