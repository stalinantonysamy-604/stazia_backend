import income_expense_CategoryModel from "../models/income_expense_CategoryModel.js"

export const inc_exp_create = async (req, res, next) => {
    const { categoryType } = req.body

    if (!categoryType) {
        return res.status(400).json({
            message: "please enter type of category"
        })
    }
    try {
        const addNewCategory = await income_expense_CategoryModel.findOne(
            { categoryType: categoryType }
        )
        if (addNewCategory) {
            res.status(409).json({
                message: `${categoryType} is already exists`
            })
        }
        else {
            const addCreate = await income_expense_CategoryModel.create(
                { categoryType: categoryType }
            )
            res.status(200).json({
                message: "success",
                data: addCreate
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const getAll_inc_exp = async (req, res, next) => {
    try {
        const exists = await income_expense_CategoryModel.find({ isActive: true })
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


export const get_inc_exp = async (req, res, next) => {
    const { id } = req.params
    try {
        const exists = await income_expense_CategoryModel.findById(id)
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

export const update_inc_exp = async (req, res, next) => {
    const { id } = req.params
    const { categoryType } = req.body

    try {
        const exists = await income_expense_CategoryModel.findById(id)
        if (exists) {
            const update = await income_expense_CategoryModel.findByIdAndUpdate({ _id: id }, { categoryType: categoryType }, { new: true })
            res.status(200).json({
                message: "success",
                data: update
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

export const ena_dis_inc_exp = async (req, res, next) => {
    const { id } = req.params

    try {
        const exists = await income_expense_CategoryModel.findById(id)
        if (exists) {
            const ena_dis = await income_expense_CategoryModel.findByIdAndUpdate(
                { _id: id }, { isActive: !exists.isActive },
                { new: true })
            res.status(200).json({
                message: "success",
                data: ena_dis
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