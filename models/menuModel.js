import mongoose from "mongoose";

const menuSchema = new mongoose.Schema({
    menu_type: {
        type: String //0--> sidebarmenu, 1--> headermenu
    },
    menu_name: {
        type: String
    },
    navigate_name: {
        type: String
    },
    parent: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "menu",
    },
    order: {
        type: Number
    },
    icon_name: {
        type: String
    },
    level: {
        type: Number
    },
    is_navigate: {
        type: Boolean,
        default: false
    },
    createdby: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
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
    isActive: {
        type: Boolean,
        default: true
    },
    isDelete: {
        type: Boolean,
        default: false
    }
}, { timestamps: true })

const menu = mongoose.model("menuDetails", menuSchema)

export default menu