import propertyTypeModel from "../models/propertyTypeModel.js"
export const propertTypeCreate = async (req, res, next) => {

    const { propertyType } = req.body

    if (!propertyType) {
        return res.status(400).json({
            message: "Please enter the propertyType"
        })
    }
    try {
        const findone = await propertyTypeModel.findOne({
            propertyType: propertyType
        })

        if (findone) {
            res.status(409).json({
                message: `${propertyType} is exists`,
            })
        }

        else {
            const newCategory = await propertyTypeModel.create({ propertyType: propertyType })
            res.status(201).json({
                message: "success",
                data: newCategory
            })
        }

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}


export const getAllPropertyType = async (req, res, next) => {

    try {
        const exists = await propertyTypeModel.find({
            // isActive:true
        })

        if (exists.length > 0) {
            res.status(200).json({
                message: "success",
                data: exists
            })
        }

        else {
            res.status(400).json({
                message: "not exists"
            })
        }

    } catch (error) {
        res.status(400).json({
            message: error.message
        })

    }
}


export const getAllActivePropertyType = async (req, res, next) => {

    try {
        const exists = await propertyTypeModel.find({
            isActive:true
        })

        if (exists.length > 0) {
            res.status(200).json({
                message: "success",
                data: exists
            })
        }

        else {
            res.status(400).json({
                message: "not exists"
            })
        }

    } catch (error) {
        res.status(400).json({
            message: error.message
        })

    }
}


export const getPropertyType = async (req, res, next) => {
    const { id } = req.params
    try {

        const exists = await propertyTypeModel.findOne({
            _id: id
        })

        if (exists) {
            res.status(200).json({
                message: "success",
                data: exists
            })
        }

        else {
            res.status(400).json({
                message: "id not existe"
            })
        }

    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}

export const editPropertyType = async (req, res, next) => {
    const { id } = req.params
    const { propertyType } = req.body
    try {
        const exists = await propertyTypeModel.findOne({
            _id: id
        })

        if (exists) {


            const existsidwithPropertyType = await propertyTypeModel.findOne({
                propertyType
            })
            if (existsidwithPropertyType && existsidwithPropertyType._id.toString() == id) {
                let updatePropertyType = await propertyTypeModel.findOneAndUpdate(
                    { _id: id },
                    { propertyType: propertyType },
                    { new: true }
                )
                res.status(200).json({
                    message: "success",
                    data: updatePropertyType
                })
            } else if (existsidwithPropertyType) {
                res.status(409).json({
                    message: `${propertyType} is exists`,
                })
            }
            else {

                let updatePropertyType = await propertyTypeModel.findOneAndUpdate(
                    { _id: id },
                    { propertyType: propertyType },
                    { new: true }
                )
                res.status(200).json({
                    message: "success",
                    data: updatePropertyType
                })

            }

        }

        else {
            res.status(400).json({
                message: "not exists"
            })
        }


    } catch (error) {
        res.status(400).json({
            message: error.mssage
        })
    }
}

export const enableDisableType = async (req, res, next) => {
    const { id } = req.params

    try {

        const exists = await propertyTypeModel.findById(id)
        // console.log("akkk",!exists.isActive)

        if (exists) {
            const ena_Dis_type = await propertyTypeModel.findOneAndUpdate({ _id: id }, { isActive: !exists.isActive }, { new: true })

            res.status(200).json({
                message: "success",
                data: ena_Dis_type
            })
        }

        else {
            res.status(400).json({
                message: "not exists"
            })
        }
    } catch (error) {
        res.status(400).json({
            message: error.message
        })
    }
}