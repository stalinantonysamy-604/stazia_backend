import express from "express"

const router = express()

import {serviceEnquiryCreate,getAllEnquiryPagination} from "../controller/serviceEnquiryController.js"

router.post("/serviceEnquiryCreate",serviceEnquiryCreate)
router.get("/getAllEnquiryPagination",getAllEnquiryPagination)

export default router
