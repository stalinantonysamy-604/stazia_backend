import { Schema, model } from "mongoose";

const teamSchema = new Schema({
    staffName: {
        type: String,
        required: true
    },
    staffPhoto: [{
        type: String,
        required: true

    }],
    staffPosition: {
        type: String,
        required: true

    },
    officeId: {
        type: String,
        required: true

    },
    Phone: {
        type: Number,
        required: true

    },
    fax: {
        type: Number,
        required: true

    },
    staffEmail: {
        type: String,
        required: true
    },

    faceBookLink: {
        type: String,
    },
    twitterLink: {
        type: String,
    },
    instagramLink: {
        type: String,
    },
    linkedInLink: {
        type: String,
    },
    isActive: {
        type: Boolean,


        default: true,
    }, createdAt: {
        type: Date,
        required: true,
        default: Date.now,
    },
}, { timestamps: true })

const teamModel = model(
    "team",
    teamSchema
);
export default teamModel;