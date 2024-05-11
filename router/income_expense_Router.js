import express from "express"

const router = express() 


import {inc_exp_create,getAll_inc_exp,get_inc_exp,update_inc_exp,ena_dis_inc_exp} from "../controller/income_expense_Controller.js"

router.post("/inc_exp_create",inc_exp_create)
router.get("/getAll_inc_exp",getAll_inc_exp)
router.get("/get_inc_exp/:id",get_inc_exp)
router.put("/update_inc_exp/:id",update_inc_exp)
router.put("/ena_dis_inc_exp/:id",ena_dis_inc_exp)

export default router