import {Schema, model} from "mongoose"

const inc_exp_cat = new Schema({
    categoryType:{
        type:String
    },
    isActive:{
        type:Boolean,
        default:true
    }
}, {timestamps:true}
) 

const inc_exp = model("income_expenses",inc_exp_cat)

export default inc_exp