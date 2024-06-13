// service name
// service details [{content details:[]},
// service content images]

import mongoose from "mongoose"

const services = new mongoose.Schema(
  {
    bannerImage: [
      {
        type: String,
        required: true,
      },
    ],
    servicesName: {
      type: String,
    },
    servicesDetails: [
      {
        contentDetails: {
          type: Array,
        },
        servicesContentImages: {
          type: Array,
        },
      },
    ],
    serviceBackgroundImage: {
      type: String,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
    isDelete: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const servicesModel = mongoose.model("services", services)

export default servicesModel