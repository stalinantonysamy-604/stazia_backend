import express from 'express'
//import role controller page
import {  addAmenities,findAmneties,amenitiesById,updateAmenities,deleteAmenities } from '../controller/amenitiesController.js'
const amenitiesRouter = express()

/*create role*/
amenitiesRouter.post('/add_amenities', addAmenities)
/*create role*/

/*find role*/

amenitiesRouter.get('/all_amenities', findAmneties)

/*find role*/


/*find by id role*/
amenitiesRouter.get('/get_amenities/:id',amenitiesById)
/*find by id role*/

/*update role  by id */
amenitiesRouter.put('/update_amenities/:id',updateAmenities)

/*update role  by id */

/*delete role  by id */
amenitiesRouter.patch('/amenities_status/:id',deleteAmenities)
/*delete role  by id */

export default amenitiesRouter

