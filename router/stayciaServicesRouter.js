import express from "express"

const router = express()

import { createServices, getallServices,getallActiveServices, getServices, editServices, enableDisableServices } from "../controller/stayciaServicesController.js"

router.post("/createServices", createServices)
router.get("/getallServices", getallServices)
router.get("/getallActiveServices", getallActiveServices)
router.get("/getServices/:id", getServices)
router.put("/editServices/:id", editServices)
router.put("/enableDisableServices/:id", enableDisableServices)

export default router
