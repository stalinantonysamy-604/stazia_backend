import mongoose from "mongoose";
import { Schema, model } from "mongoose";

// Define the schema
const bookingModel = new mongoose.Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "user",
    required: true,
  },
  productId: {
    type: Schema.Types.ObjectId,
    ref: "lands",
    required: true,
  },
  Name: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  bookingDates: {
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
  },
});

const propertyBooking = mongoose.model(
  "property_booking_details",
  bookingModel
);

export default propertyBooking;
