// const express = require("express")
// const router = express.Router()
import express from 'express'
const router = express()
// const propertyTypeController = require("../Controller/propertyTypeController.js")
import  propertyTypeController from '../controller/propertyTypeController'

router.post("/propertTypeCreate", propertyTypeController.propertTypeCreate)
router.get("/getAllPropertyType",propertyTypeController.getAllPropertyType)
router.get("/getPropertyType/:id",propertyTypeController.getPropertyType)
router.put("/editPropertyType/:id",propertyTypeController.editPropertyType)
router.put("/enableDisableType/:id",propertyTypeController.enableDisableType)




// module.exports = router
export default router
