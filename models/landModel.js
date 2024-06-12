import { Schema, model } from "mongoose";

const landSchema = new Schema(
  {
    overAllRating: {
      type: Number,
    },

    reviews: [
      {
        reviewUser: {
          type: Schema.Types.ObjectId,
          ref: "user",
        },
        reviewTitle: {
          type: String,
        },
        description: {
          type: String,
        },
        isActive: {
          type: Boolean,
          default: true,
        },
        reviewTime: {
          type: Date,
        },
        ratingNumber: {
          Number,
        },
      },
    ],

    userId: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    propertyTitle: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    type: {
      type: Schema.Types.ObjectId,
      ref: "property_type",
      required: true,
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "property_category",
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    area: {
      type: String,
      required: true,
    },
    rooms: {
      type: Number,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    state: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      required: true,
    },
    neighbourhood: {
      type: String,
      required: true,
    },
    zip: {
      type: Number,
      required: true,
    },
    country: {
      type: String,
      required: true,
    },
    propertyId: {
      type: String,
      required: true,
    },
    areaSize: {
      type: String,
      required: true,
    },
    sizePrefix: {
      type: String,
      required: true,
    },
    landArea: {
      type: String,
      required: true,
    },
    bedrooms: {
      type: Number,
      required: true,
    },
    bathrooms: {
      type: Number,
      required: true,
    },
    garage: {
      type: String,
      required: true,
    },
    garagaeSize: {
      type: String,
      required: true,
    },
    yearBuilt: {
      type: String,
      required: true,
    },
    videoUrl: [
      {
        type: String,
        required: true,
      },
    ],
    amenities: [
      {
        type: Schema.Types.ObjectId,
        ref: "amenities",
      },
    ],
    propertyImage: [
      {
        type: String,
      },
    ],
    attachments: {
      type: String,
    },
    planDescription: {
      type: String,
      required: true,
    },
    planBedrooms: {
      type: Number,
      required: true,
    },
    planBathrooms: {
      type: Number,
      required: true,
    },
    planPrice: {
      type: Number,
      required: true,
    },
    pricePostfix: {
      type: Number,
      required: true,
    },
    planSize: {
      type: String,
    },
    planImage: [
      {
        type: String,
      },
    ],
    commission: {
      type: Number,
      required: true,
    },
    bookingDates:[ {
      startDate: {
        type: Date,
        required: true,
      },
      endDate: {
        type: Date,
        required: true,
      },
    }],

    createdBy: {
      type: String,
      default: "staycia",
    },
    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const landModels = model(
    "lands",
    landSchema
);
export default landModels;