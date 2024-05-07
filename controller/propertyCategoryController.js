// const propertyCategoryModel = require ("../Models/propertyCategoryModel.js")
import propertyCategoryModel from "../models/propertyCategoryModel.js"

export const propertyCategoryCreate = async (req, res,next) => {
    const {categoryName} = req.body


    try {
        const findone = await propertyCategoryModel.findOne({
            categoryName:categoryName
        })
    
        if(findone) {
            res.status(409).json({
                message:`${categoryName}is exists`,
            })
        }
    
        else{
            const newCategory = await propertyCategoryModel.create({categoryName:categoryName})
            res.status(201).json({
                message:"success",
                data:newCategory
            })
        }
    
    } catch (error) {
        res.status(400).json({
            message:error.message
         }) 
    }
}

export const getAllPropertyCategory = async (req, res, next) => {


    try {
        const exists = await propertyCategoryModel.find({isActive:true})

        if(exists.length>0) {
            res.status(200).json({
                message:"success",
                data:exists
            })
        }

        else{
            res.status(400).json({
                message:"not exists"
            })
        }

    } catch (error) {
        res.status(400).json({
            message:error.message
        })
        
    }
}
export const getProperty = async (req, res, next) => {
    const {id} = req.params
    try {

        const exists = await propertyCategoryModel.findOne({
            _id:id
        })

        if(exists) {
            res.status(200).json({
                message:"success",
                data:exists
            })
        }
        
        else{
            res.status(400).json({
                message:"id not existe"
            })
        }

    } catch (error) {
        res.status(400).json({
            message:error.message
        })
    }
}

export const editProperty = async (req, res, next) => {
    const {id} = req.params
    const {categoryName} = req.body
    try {
        const exists = await propertyCategoryModel.findOne({
            _id:id
        })  

        if(exists) {
            let updateProperty = await propertyCategoryModel.findOneAndUpdate(
                {_id:id},
                {categoryName:categoryName},
                {new:true}
            )
            res.status(200).json({
                message:"success",
                data:updateProperty
            })
        }

        else{
            res.status(400).json({
                message:"not exists"
            })
        }


    } catch (error) {
        res.status(400).json({
            message:error.mssage
       })
    }
}

export const enableDisableCategory = async (req, res, next) => {
    const {id} = req.params

    try {

        const exists = await propertyCategoryModel.findById({id})

        if (exists) {
           const ena_Dis_category = await propertyCategoryModel.findOneAndUpdate({_id:id},{isActive:!exists.isActive},{new:true})

           res.status(200).json({
            message:"success",
            data:ena_Dis_category
           })
        }

        else{
            res.status(400).json({
                message:"not exists"
            })
        }
    } catch (error) {
        res.status(400).json({
            message:error.message
        })
    }
}