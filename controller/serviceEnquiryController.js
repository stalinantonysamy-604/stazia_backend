import serviceEnquiryModel from "../models/serviceEnquiryModel.js"
import stayciaServicesModel from "../models/stayciaServicesModel.js"


export const serviceEnquiryCreate = async (req, res, next) => {
    const {serviceEnquiry,email,name,phoneNumber,description,phdetail} = req.body

    if(!serviceEnquiry) {
       return res.status(400).json({
            message:"Please enter serviceEnquiry"
        })
    }

    if(!email) {
        return  res.status(400).json({
            message:"Please enter email"
        })
    }

    if(!name) {
        return res.status(400).json({
            message:"Please enter name"
        })
    }

    if(!phoneNumber) {
        return  res.status(400).json({
            message:"Please enter phoneNumber"
        })
    }

    try {
        const exists = await stayciaServicesModel.findOne({
            _id:serviceEnquiry
        })

        if(exists){
            const newEnquiry = await serviceEnquiryModel.create({serviceEnquiry,email,name,phoneNumber,description,phdetail})
            res.status(201).json({
                message:"Your Enquiry Submited Successfully"
            })
        }

        else{
            res.status(404).json({
                message:"Service not exists"
            })
        }
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
}

export const getAllEnquiryPagination = async (req, res, next) => {
    const {page = 1, limit = 10, search='',} = req.query 
    try {

        const searchQuery = {
            isActive:true,
            ...(search && {name:new RegExp(search, 'i')})
        }
        
        const total = await serviceEnquiryModel.countDocuments(searchQuery)

        const exists = await serviceEnquiryModel.find(searchQuery)
        .skip((page-1)*limit)
        .limit(parseInt(limit))
        .populate({
            path:"serviceEnquiry",
            select:"servicesName"
        })

        if(exists.length > 0) {
            res.status(200).json({
                message:"success",
                data:exists,
                total,
                page,
                pages:Math.ceil(total/limit)
            })
        }
        else{
            res.status(200).json({
                message:"not exists"
            })
        }
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
}