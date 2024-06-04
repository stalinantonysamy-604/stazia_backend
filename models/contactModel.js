import { Schema, model } from "mongoose";


// Define the schema
const contactSchema = new Schema({

    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
    },
    phone: {
        type: String,
        required: true,
    },
    subject: {
        type: Schema.Types.ObjectId,
        ref: "contactCategory",
        required: true
    },
    message: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }

}, { timestamps: true });


const contactModel = model('contact_email', contactSchema);


export default contactModel