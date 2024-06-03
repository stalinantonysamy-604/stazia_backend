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

// Get all property types with pagination
export const getAllPropertyTypePagination = async (req, res, next) => {
    const { page = 1, limit = 10, search='' } = req.query;

    try {
        const searchQuery = search ? { propertyType: new RegExp(search, 'i') } : {};
        const total = await propertyTypeModel.countDocuments(searchQuery);
        const propertyTypes = await propertyTypeModel.find(searchQuery)
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        res.status(200).json({
            message: "success",
            data: propertyTypes,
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

// Get all active property types with pagination
export const getAllActivePropertyTypePagination = async (req, res, next) => {
    const { page = 1, limit = 10, search='', isActive = true, } = req.query;

    try {
        const searchQuery = {
            isActive:isActive === 'true',
            ...(search && {propertyType: new RegExp(search,'i')})
        }
        const total = await propertyTypeModel.countDocuments(searchQuery);
        const activePropertyTypes = await propertyTypeModel.find(searchQuery)
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        res.status(200).json({
            message: "success",
            data: activePropertyTypes,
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

// export const getPropertyTypeAggregate = async (req, res, next) => {
//     const { id } = req.params;
//     try {
//         const objectId = new mongoose.Types.ObjectId(id); // Ensure id is a valid ObjectId
        
//         const result = await propertyTypeModel.aggregate([
//             {
//                 $match: { _id: objectId }
//             }
//         ]);

//         if (result.length > 0) {
//             res.status(200).json({
//                 message: "success",
//                 data: result[0] // result is an array, so we return the first element
//             });
//         } else {
//             res.status(400).json({
//                 message: "id not exist"
//             });
//         }
//     } catch (error) {
//         res.status(400).json({
//             message: error.message
//         });
//     }
// }


