import { Schema, model } from "mongoose";

const landSchema = new Schema({
    overAllRating:{
        type:Number
    },

    reviews: [
        {
            reviewUser: {
                type: Schema.Types.ObjectId,
                ref: "user",
            },
            reviewTitle: {
                type: String
            },
            description: {
                type: String
            },
            isActive: {
                type: Boolean,
                default: true
            },
            reviewTime: {
                type: Date,
            },
            ratingNumber: {
                Number
            }
        },
    ],

    userId: {
        type: Schema.Types.ObjectId,
        ref: "user",
        required: true
    },
    propertyTitle: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true

    },
    type: {
        type: String,
        required: true

    },
    status: {
        type: Boolean,
        required: true,
        default: true
    },
    price: {
        type: Number,
        required: true
    },
    area: {
        type: String,
        required: true

    },
    rooms: {
        type: Number,
        required: true

    },
    address: {
        type: String,
        required: true
    },
    state: {
        type: String,
        required: true
    },
    city: {
        type: String,
        required: true
    },
    neighbourhood: {
        type: String,
        required: true

    },
    zip: {
        type: Number,
        required: true
    },
    country: {
        type: String,
        required: true
    },
    propertyId: {
        type: String,
        required: true
    },
    areaSize: {
        type: String,
        required: true
    },
    sizePrefix: {
        type: String,
        required: true
    },
    landArea: {
        type: String,
        required: true
    },
    bedrooms: {
        type: Number,
        required: true
    },
    bathrooms: {
        type: Number,
        required: true
    },
    garage: {
        type: String,
        required: true
    },
    garagaeSize: {

        type: String,
        required: true

    },
    yearBuilt: {
        type: String,
        required: true
    },
    videoUrl: [{
        type: String,
        required: true
    }],
    amenities: [{
        type: Schema.Types.ObjectId,
        ref: "amenities",
    }],
    propertyImage: [{
        type: String,
        required: true


    }],
    attachments: {
        type: String,
        required: true

    },
    planDescription: {
        type: String,
        required: true
    },
    planBedrooms: {
        type: Number,
        required: true
    },
    planBathrooms: {
        type: Number,
        required: true
    },
    planPrice: {
        type: Number,
        required: true
    },
    pricePostfix: {
        type: Number,
        required: true
    },
    planSize: {
        type: String,
        required: true
    },
    planImage: [{
        type: String,
        required: true


    }],
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }





}, { timestamps: true })

const landModels = model(
    "lands",
    landSchema
);
export default landModels;