import express from "express";
//import role controller page
import {
  addAmenities,
  findAmneties,
  amenitiesById,
  updateAmenities,
  deleteAmenities,
  adminFindAmneties,
  searchAmneties,
} from "../controller/amenitiesController.js";
const amenitiesRouter = express();

/*create amenities*/
amenitiesRouter.post("/add_amenities", addAmenities);
/*create amenities*/

/*find amenities*/

amenitiesRouter.get("/all_amenities_user", findAmneties);

/*find amenities*/
amenitiesRouter.get("/all_amenities", adminFindAmneties);

/*find by id amenities*/
amenitiesRouter.get("/get_amenities/:id", amenitiesById);
/*find by id amenities*/

/*update amenities  by id */
amenitiesRouter.put("/update_amenities/:id", updateAmenities);

/*update amenities  by id */

/*delete amenities  by id */
amenitiesRouter.put("/amenities_status/:id", deleteAmenities);
/*delete amenities  by id */

//search amenities
amenitiesRouter.post("/search-amenities", searchAmneties);

export default amenitiesRouter;
