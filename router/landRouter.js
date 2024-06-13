import express from "express";
const landRouter = express();
import {
  addLand,
  addreview,
  editLand,
  findAllLand,
  findAllLandByUserId,
  findOneLandDetails,
  uiFindLand,
  land_id
} from "../controller/landController.js";
import { protect } from "../middleware/protect.js";

//add land router
landRouter.post("/add_land", addLand);
//add land router

//find all lands

landRouter.get("/find_land", findAllLand);
//find all lands


landRouter.get("/find_one_land/:id", findOneLandDetails);
//find land user by id

landRouter.get("/find_land_user/:id", findAllLandByUserId);

landRouter.put("/addReview/:id",protect, addreview);

//find land by id

//edit land
landRouter.put('/edit_land/:id', editLand)



//property find in client side
landRouter.get("/uifindland", uiFindLand);


landRouter.get("/list_review_land/:id", land_id);


export default landRouter;
