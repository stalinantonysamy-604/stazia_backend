// const express = require("express")
// const router = express.Router()
import express from 'express'
const router = express()
// const propertyTypeController = require("../Controller/propertyTypeController.js")
import  {propertTypeCreate,getAllPropertyType,getAllActivePropertyType,getPropertyType,editPropertyType,enableDisableType} from '../controller/propertyTypeController.js'

router.post("/propertTypeCreate", propertTypeCreate)
router.get("/getAllPropertyType",getAllPropertyType)
router.get("/getAllActivePropertyType",getAllActivePropertyType)
router.get("/getPropertyType/:id",getPropertyType)
router.put("/editPropertyType/:id",editPropertyType)
router.put("/enableDisableType/:id",enableDisableType)




// module.exports = router
export default router
