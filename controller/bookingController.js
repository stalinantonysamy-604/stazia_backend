import bookingDates from "../models/bookingModel.js";
import landModels from "../models/landModel.js";
import recentlyViewedModel from "../models/recentlyViewedModel.js";
import mongoose from "mongoose";
const postBookingDates = async (req, res) => {
  try {
    console.log(req.body, "kk");

    const land = await landModels.findOne({ _id: req.body.productId });

    if (!land) {
      return res
        .status(404)
        .json({ status: "error", message: "Land not found" });
    }

    console.log("workingfine");

    land.bookingDates.push(req.body.bookingDates);
    await land.save();

    const storeBooking = new bookingDates(req.body);
    await storeBooking.save();

    res.status(200).json({
      status: "successs",
      message: "Booking succesfully",
      data: storeBooking,
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: error.message });
  }
};

const getBookingDetails = async (req, res) => {
  try {
    const details = await bookingDates
      .find()
      .populate("userId")
      .populate("productId");
    return res.status(200).json({ status: "success", data: details });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

const getBookingDetailsByUser = async (req, res) => {
  const userId = req.params.id;

  try {
    const details = await bookingDates.find({ userId: userId });
    res.status(200).json({ status: "success", data: details });
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: "Internal server error" });
  }
};




const storeRecentlyViewed = async (req, res) => {
  console.log(req.body, "working fine or not");

  const { userId, productId } = req.body;

  try {
    // Find the recently viewed document for the user
    let recentlyViewedDoc = await recentlyViewedModel.findOne({ userId });

    if (!recentlyViewedDoc) {
      // If no document exists, create a new one
      recentlyViewedDoc = new recentlyViewed({
        userId,
        productIds: [productId],
      });
    } else {
      // If document exists, add the new product ID
      const productIndex = recentlyViewedModel.productIds.indexOf(productId);

      if (productIndex !== -1) {
        // If the product is already in the list, remove it
        recentlyViewedDoc.productIds.splice(productIndex, 1);
      }

      // Add the product to the beginning of the array
      recentlyViewedDoc.productIds.unshift(productId);

      // Ensure only the latest 3 products are kept
      if (recentlyViewedDoc.productIds.length > 3) {
        recentlyViewedDoc.productIds = recentlyViewedDoc.productIds.slice(0, 3);
      }
    }
    // Save the updated document
    await recentlyViewedDoc.save();

    res.status(200).json(recentlyViewedDoc);
  } catch (error) {
    console.error("Error adding product to recently viewed:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const getrecentview = async (req, res) => {
  const userId = req.params;
  console.log(userId, "working fine or not");

  try {
    const getViewData = await recentlyViewedModel
      .find({ userId: "6667ebf79c1327255bda1f95" })
      .populate("userId")
      .populate("productIds");
    console.log(getViewData, "working fine or nor");

    res.status(200).json(getViewData);
  } catch (error) {
    console.error("Error adding product to recently viewed:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


export {
  postBookingDates,
  getBookingDetails,
  getBookingDetailsByUser,
  storeRecentlyViewed,
  getrecentview,
};
