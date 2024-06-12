import bookingDates from "../models/bookingModel.js";
import landModels from "../models/landModel.js";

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

export { postBookingDates, getBookingDetails };
