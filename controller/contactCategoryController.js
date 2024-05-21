import contactCategoryModel from "../models/contactCategoryModel.js"

export const ContactcreateCategory = async (req, res, next) => {
    const { categoryName } = req.body
    if (!categoryName) {
        return res.status(400).json({
            message: "Please enter your categoryName"
        })
    }
    try {
        const find = await contactCategoryModel.findOne({
            categoryName: categoryName
        })
        if (find) {
            res.status(409).json({
                message: `${categoryName} already exists`
            })
        }
        else {
            const create = await contactCategoryModel.create({
                categoryName: categoryName
            })
            res.status(201).json({
                message: "success",
                data: create
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const getallcontactCategory = async (req, res, next) => {
    try {
        const exists = await contactCategoryModel.find({
            // isActive: true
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
        res.status(500).json({
            message: error.message
        })
    }
}

export const getallActivecontactCategory = async (req, res, next) => {
    try {
        const exists = await contactCategoryModel.find({
            isActive: true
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
        res.status(500).json({
            message: error.message
        })
    }
}

export const getContactCategory = async (req, res, next) => {
    const { id } = req.params
    try {
        const exists = await contactCategoryModel.findById(
            id
        )
        if (exists) {
            res.status(200).json({
                message: "success",
                data: exists
            })
        }
        else {
            res.status(400).json({
                message: "id not exists"
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const editContactCategory = async (req, res, next) => {
    const { id } = req.params
    const { categoryName } = req.body
    try {
        const exists = await contactCategoryModel.findOne({
            _id: id
        })

        if (exists) {

            const existsidwithcategoryName = await contactCategoryModel.findOne({
                categoryName
            })
            if (existsidwithcategoryName && existsidwithcategoryName._id.toString() == id) {
                let updateContact = await contactCategoryModel.findOneAndUpdate(
                    { _id: id },
                    { categoryName: categoryName },
                    { new: true }
                )
                res.status(200).json({
                    message: "success",
                    data: updateContact
                })
            }

            else if (existsidwithcategoryName) {
                res.status(409).json({
                    message: `${categoryName} is exists`,
                })
            }
            else {
                let editContact = await contactCategoryModel.findOneAndUpdate(
                    { _id: id },
                    { categoryName: categoryName },
                    { new: true }
                )
                res.status(200).json({
                    message: "success",
                    data: editContact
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

export const enable_disable_contactCategory = async (req, res, next) => {
    const { id } = req.params
    try {
        const exists = await contactCategoryModel.findById(id)
        if (exists) {
            const enable_disable = await contactCategoryModel.findByIdAndUpdate(
                { _id: id },
                { isActive: !exists.isActive },
                { new: true })
            res.status(200).json({
                message: "success",
                data: enable_disable
            })
        }
        else {
            res.status(400).json({
                message: "not exists"
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}