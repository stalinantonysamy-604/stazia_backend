// const propertyCategoryModel = require ("../Models/propertyCategoryModel.js")
import propertyCategoryModel from "../models/propertyCategoryModel.js"
import bcryptjs from 'bcryptjs'

export const propertyCategoryCreate = async (req, res, next) => {
    const { categoryName, pwd } = req.body

    if (!categoryName) {
        return res.status(400).json({
            message: "Please enter the categoryName"
        })
    }

    // if (!pwd) {
    //     return res.status(400).json({
    //         message: "Please enter the pwd"
    //     })
    // }


    try {
        const findone = await propertyCategoryModel.findOne({
            categoryName: categoryName,
        })

        if (findone) {
            res.status(409).json({
                message: `${categoryName} is exists`,
            })
        }

        else {
            // let hasbpwd = bcryptjs.hashSync(pwd, 10)
            // console.log(hasbpwd, "hasbpwdhasbpwd")
            const newCategory = await propertyCategoryModel.create({
                categoryName: categoryName,
                // pwdcheck: hasbpwd


            })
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

export const getAllPropertyCategory = async (req, res, next) => {

    // Pagination parameters
    const page = parseInt(req.query.page) || 1; // Default to page 1 if not provided
    const limit = parseInt(req.query.limit) || 10; // Default limit to 10 if not provided

    console.log("req.query", req.query)
    console.log("page", page)
    console.log("limit", limit)
    // Calculate the index of the first document in the current page
    const startIndex = (page - 1) * limit;

    try {
        const exists = await propertyCategoryModel.find({
            // isActive:true
        })
        // .skip(startIndex)
        // .limit(limit);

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

export const getAllActivePropertyCategory = async (req, res, next) => {

    // Pagination parameters
    const page = parseInt(req.query.page) || 1; // Default to page 1 if not provided
    const limit = parseInt(req.query.limit) || 10; // Default limit to 10 if not provided

    console.log("req.query", req.query)
    console.log("page", page)
    console.log("limit", limit)
    // Calculate the index of the first document in the current page
    const startIndex = (page - 1) * limit;

    try {
        const exists = await propertyCategoryModel.find({
            isActive:true
        })
        // .skip(startIndex)
        // .limit(limit);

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

export const getPropertyCategory = async (req, res, next) => {
    const { id } = req.params
    // let {pwwww}= req.body
    try {

        const exists = await propertyCategoryModel.findOne({
            _id: id
        })

        // console.log("exists", exists)
        // console.log("exists.pwdcheck",exists.pwdcheck)

        //         let checkpassword = bcryptjs.compareSync(pwwww,exists.pwdcheck)
        // console.log(checkpassword,"checkpassword")
        //         if(!checkpassword) return res.status(400).json({
        //             message:"passwod is wrong"
        //         })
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

export const editPropertyCategory = async (req, res, next) => {
    const { id } = req.params
    const { categoryName } = req.body
    try {
        const exists = await propertyCategoryModel.findOne({
            _id: id
        })

        if (exists) {

            const existsidwithcategoryName = await propertyCategoryModel.findOne({
                categoryName
            })
            if (existsidwithcategoryName && existsidwithcategoryName._id.toString() == id) {
                let updateProperty = await propertyCategoryModel.findOneAndUpdate(
                    { _id: id },
                    { categoryName: categoryName },
                    { new: true }
                )
                res.status(200).json({
                    message: "success",
                    data: updateProperty
                })
            }

            else if (existsidwithcategoryName) {
                res.status(409).json({
                    message: `${categoryName} is exists`,
                })
            }
            else {
                let updateProperty = await propertyCategoryModel.findOneAndUpdate(
                    { _id: id },
                    { categoryName: categoryName },
                    { new: true }
                )
                res.status(200).json({
                    message: "success",
                    data: updateProperty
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

export const enableDisableCategory = async (req, res, next) => {
    const { id } = req.params

    try {

        const exists = await propertyCategoryModel.findById(id)

        if (exists) {
            const ena_Dis_category = await propertyCategoryModel.findOneAndUpdate(
                { _id: id }, { isActive: !exists.isActive }, { new: true })

            res.status(200).json({
                message: "success",
                data: ena_Dis_category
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

export const getAllPropertyCategoryPagination = async (req, res, next) => {
    const {page=1, limit=10, search=''} = req.query
    try {
        const searchQuery = search ? {categoryName: new RegExp(search ,'i')} : {}
        const total = await propertyCategoryModel.countDocuments(searchQuery)
        const paginationcategory = await propertyCategoryModel.find(searchQuery)
        .skip((page-1)*limit)
        .limit(parseInt(limit))
        res.status(200).json({
            message:"success",
            data:paginationcategory,
            total,
            page,
            pages:Math.ceil(total/limit)
        })
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
}

export const getAllActivePropertyCategoryPagination = async (req, res, next) => {
    const { page = 1, limit = 10, search = '', isActive = true} = req.query;

    try {
       
        const searchQuery = {
            isActive:isActive === 'true',
            ...(search && { categoryName: new RegExp(search, 'i') })
        };

       
        const total = await propertyCategoryModel.countDocuments(searchQuery);

        
        const paginationCategory = await propertyCategoryModel.find(searchQuery)
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        
        res.status(200).json({
            message: "success",
            data: paginationCategory,
            total,
            page,
            pages: Math.ceil(total / limit)
        });
    } catch (error) {
       
        res.status(500).json({
            message: error.message
        });
    }
};

// export const deleteProperty =  async (req, res) => {
//     const {id} = req.params
//     try {
//      const del=  await propertyCategoryModel.findByIdAndDelete(id);
//       res.json({ message: 'Property deleted' });
//     } catch (err) {
//       res.status(500).json({ message: err.message });
//     }
//   }