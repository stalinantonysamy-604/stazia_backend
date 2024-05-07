import mongoose from "mongoose";

const { Schema, model } = mongoose;

const menuSchema = new Schema({

    sideBar: {
        type: String,
        require: true


    },
    parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Menu' },
    children: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Menu' }],
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }






}, { timestamps: true });

const menuBarModel = model("Menu", menuSchema);

export default menuBarModel;
