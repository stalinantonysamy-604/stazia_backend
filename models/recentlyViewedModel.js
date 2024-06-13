import mongoose from "mongoose";
const { Schema, model } = mongoose;

// Define the schema
const recentlyViewedSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "user",
    required: true, // Assuming userId is required
  },
  productIds: [
    {
      type: Schema.Types.ObjectId,
      ref: "lands",
      required: true, // Assuming each productId is required
    },
  ],
});

// Create the model
const RecentlyViewed = model("RecentlyViewed", recentlyViewedSchema);

export default RecentlyViewed;
