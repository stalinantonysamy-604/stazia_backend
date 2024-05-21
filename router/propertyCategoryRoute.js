// const express = require ("express")
import express from 'express'

// const router = express.Router()
const router = express()

// const propertyCategory = require ("../Controller/propertyCategoryController")
import {propertyCategoryCreate,getAllPropertyCategory,getAllActivePropertyCategory,getPropertyCategory,editPropertyCategory,enableDisableCategory} from  '../controller/propertyCategoryController.js'
// import {propertyCategoryCreate} from  '../controller/propertyCategoryController'

// router.post("/propertyCategoryCreate", propertyCategoryCreate)
router.post("/propertyCategoryCreate", propertyCategoryCreate)
router.get("/getAllPropertyCategory", getAllPropertyCategory)
router.get("/getAllActivePropertyCategory", getAllActivePropertyCategory)
router.get("/getPropertyCategory/:id", getPropertyCategory)
router.put("/editPropertyTypeCategory/:id", editPropertyCategory)
router.put("/enableDisableCategory/:id", enableDisableCategory)







// module.exports = router
export default router
