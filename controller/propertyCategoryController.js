// const propertyCategoryModel = require ("../Models/propertyCategoryModel.js")
import propertyCategoryModel from "../models/propertyCategoryModel.js"

export const propertyCategoryCreate = async (req, res,next) => {
    const {categoryName} = req.body

    if(!categoryName) {
        return res.status(400).json({
            message:"Please enter the categoryName "
        })
    }


    try {
        const findone = await propertyCategoryModel.findOne({
            categoryName:categoryName
        })
    
        if(findone) {
            res.status(409).json({
                message:`${categoryName} is exists`,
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

     // Pagination parameters
     const page = parseInt(req.query.page) || 1; // Default to page 1 if not provided
     const limit = parseInt(req.query.limit) || 10; // Default limit to 10 if not provided

     console.log("req.query",req.query)
     console.log("page",page)
     console.log("limit",limit)
     // Calculate the index of the first document in the current page
     const startIndex = (page - 1) * limit;

    try {
        const exists = await propertyCategoryModel.find({
            // isActive:true
        })
        // .skip(startIndex)
        // .limit(limit);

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
export const getPropertyCategory = async (req, res, next) => {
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

export const editPropertyCategory = async (req, res, next) => {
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

        const exists = await propertyCategoryModel.findById(id)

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

// export const deleteProperty =  async (req, res) => {
//     const {id} = req.params
//     try {
//      const del=  await propertyCategoryModel.findByIdAndDelete(id);
//       res.json({ message: 'Property deleted' });
//     } catch (err) {
//       res.status(500).json({ message: err.message });
//     }
//   }