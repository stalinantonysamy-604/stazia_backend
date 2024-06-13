import express from "express";
import {
  getBookingDetails,
  postBookingDates,
  getBookingDetailsByUser,
  storeRecentlyViewed,
  getrecentview,
} from "../controller/bookingController.js";

const bookingDatesRouter = express();

bookingDatesRouter.post("/postbookingdates", postBookingDates);
bookingDatesRouter.get("/getbookingdates", getBookingDetails);
bookingDatesRouter.get("/getBookingDetailsByUser/:id", getBookingDetailsByUser);
bookingDatesRouter.post("/storeRecentlyViewed", storeRecentlyViewed);
bookingDatesRouter.get("/getrecentview/:id", getrecentview);

export default bookingDatesRouter;
