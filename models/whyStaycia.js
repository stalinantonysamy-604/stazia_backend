import { model, Schema } from 'mongoose';

const whyStayciaSchema = new Schema({
    bannerImage: [{
        type: String,
        required: true
    }],
    mainTitle: {
        type: String,
        required: true
    },
    subTitle: {
        type: String,
        required: true

    },
    whyStayciaPoints: [
        {
            title: {
                type: String,
                required: true

            }, description: {
                type: String,
                required: true
            }
        }
    ],
    whyStayciaVideo: [
        {
            type: String,
            required: true
        }
    ],
    guestImage: [
        {
            type: String,
            required: true
        }
    ],
    guestTitle: {
        type: String,
        required: true
    },
    guestDescription: {
        type: String,
        required: true
    },
    guestHouseDetails: [
        {
            guestHouseImage: [{
                type: String,
                required: true

            }],
            guestHouseTitle: {
                type: String,
                required: true

            },
            guestHouseDescription: {
                type: String,
                required: true

            }

        }
    ],

    hostImage: [
        {
            type: String,
            required: true
        }
    ],
    hostTitle: {
        type: String,
        required: true
    },
    hostDescription: {
        type: String,
        required: true

    },
    hostHouseDetails: [
        {
            hostHouseImage: [{
                type: String,
                required: true

            }],
            hostHouseTitle: {
                type: String,
                required: true

            },
            hostHouseDescription: {
                type: String,
                required: true

            }

        }
    ],
    whyStayciaTitle: {
        type: String,
        required: true
    },
    whyStayciaSubTitle: {
        type: String,
        required: true


    },
    chooseDetails: [{
        chooseImage: [{
            type: String,
            required: true
        }],
        chooseSubHead: {
            type: String,
            required: true

        },
        chooseDescription: {
            type: String,
            required: true

        }

    }

    ],


    isActive: {
        type: Boolean,
        required: true,
        default: true


    },


    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
}, { timestamps: true });

const whyStayciaModel = model(
    "whyStaycia",
    whyStayciaSchema
);
export default whyStayciaModel;