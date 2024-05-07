// const express = require ("express")
import express from 'express'

// const router = express.Router()
const router = express()

// const propertyCategory = require ("../Controller/propertyCategoryController")
import propertyCategory from  '../controller/propertyCategoryController'
// import {propertyCategoryCreate} from  '../controller/propertyCategoryController'

// router.post("/propertyCategoryCreate", propertyCategoryCreate)
router.post("/propertyCategoryCreate", propertyCategory.propertyCategoryCreate)
router.get("/getAllPropertyCategory", propertyCategory.getAllPropertyCategory)
router.get("/getProperty/:id", propertyCategory.getProperty)
router.put("/editPropertyType/:id", propertyCategory.editProperty)
router.put("/enableDisableCategory/:id", propertyCategory.enableDisableCategory)



// module.exports = router
export default router
