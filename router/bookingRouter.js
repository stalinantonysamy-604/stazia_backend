import express from "express";
import {
  getBookingDetails,
  postBookingDates,
} from "../controller/bookingController.js";

const bookingDatesRouter = express();

bookingDatesRouter.post("/postbookingdates", postBookingDates);
bookingDatesRouter.get("/getbookingdates", getBookingDetails);

export default bookingDatesRouter;
