import express from "express"

const router = express()

import { ContactcreateCategory, getallcontactCategory, getContactCategory, editContactCategory, enable_disable_contactCategory } from "../controller/contactCategoryController.js"

router.post("/ContactcreateCategory", ContactcreateCategory)
router.get("/getallcontactCategory", getallcontactCategory)
router.get("/getContactCategory/:id", getContactCategory)
router.put("/editContactCategory/:id", editContactCategory)
router.put("/enable_disable_contactCategory/:id", enable_disable_contactCategory)

export default router