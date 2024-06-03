// const express = require("express")
// const router = express.Router()
import express from 'express'
const router = express()
// const propertyTypeController = require("../Controller/propertyTypeController.js")
import  {propertTypeCreate,getAllPropertyType,getAllActivePropertyType,getPropertyType,editPropertyType,enableDisableType,getAllPropertyTypePagination,getAllActivePropertyTypePagination} from '../controller/propertyTypeController.js'

router.post("/propertTypeCreate", propertTypeCreate)
router.get("/getAllPropertyType",getAllPropertyType)
router.get("/getAllActivePropertyType",getAllActivePropertyType)
router.get("/getPropertyType/:id",getPropertyType)
router.put("/editPropertyType/:id",editPropertyType)
router.put("/enableDisableType/:id",enableDisableType)

router.get("/getAllPropertyTypePagination",getAllPropertyTypePagination)
router.get("/getAllActivePropertyTypePagination",getAllActivePropertyTypePagination)



getAllActivePropertyTypePagination


// module.exports = router
export default router
