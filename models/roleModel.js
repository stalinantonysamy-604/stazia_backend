import { Schema, model } from "mongoose";

const roleSchema=new Schema({
    roleName:{
        type:String,
        required:true
    },
    menu_allowed_frontend:[
        {
            menu_id:{
                type: Schema.Types.ObjectId,
                ref: "menudetails",
            },
            is_m_create: {
                type: Boolean,
                default: false
            },
            is_m_view: {
                type: Boolean,
                default: false
            },
            is_m_update: {
                type: Boolean,
                default: false
            },
            is_m_delete: {
                type: Boolean,
                default: false
            },
        }
    ],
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