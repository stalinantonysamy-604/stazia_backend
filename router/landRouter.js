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
} from "../controller/landController.js";

//add land router
landRouter.post("/add_land", addLand);
//add land router

//find all lands

landRouter.get("/find_land", findAllLand);
//find all lands


landRouter.get("/find_one_land/:id", findOneLandDetails);
//find land user by id

landRouter.get("/find_land_user/:id", findAllLandByUserId);

landRouter.put("/addReview/:id", addreview);

//find land by id

//edit land
landRouter.put('/edit_land/:id', editLand)



//property find in client side
landRouter.get("/uifindland", uiFindLand);
export default landRouter;
