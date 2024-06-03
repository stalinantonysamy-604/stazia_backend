import stayciaServicesModel from "../models/stayciaServicesModel.js"

export const createServices = async (req, res, next) => {
    const { servicesName, servicesDetails, serviceBackgroundImage } = req.body
    if (!servicesName) {
        return res.status(400).json({
            message: "Please enter servicesName"
        })
    }
    if (!servicesDetails || servicesDetails.length === 0) {
        return res.status(400).json({
            message: "Please enter servicesDetails"
        })
    }
    if (!serviceBackgroundImage) {
        return res.status(400).json({
            message: "Please enter servicesName"
        })
    }

    try {
        const exists = await stayciaServicesModel.findOne({ servicesName: servicesName })
        // console.log("existsg",exists)
        // console.log("find",exists)

        if (exists) {
            res.status(409).json({
                message: `${servicesName} already exists`
            })
        }
        else {
            const newcreate = await stayciaServicesModel.create({
                servicesName: servicesName,
                servicesDetails,
                serviceBackgroundImage
            })
            res.status(200).json({
                message: "success",
                data: newcreate
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const getallServices = async (req, res, next) => {
    try {
        const exists = await stayciaServicesModel.find({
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

export const getallActiveServices = async (req, res, next) => {
    try {
        const exists = await stayciaServicesModel.find({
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

export const getServices = async (req, res, next) => {
    const { id } = req.params
    try {
        const exists = await stayciaServicesModel.findById(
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

export const getAllServicesNameList = async (req, res, next) => {
    try {
        const exists = await stayciaServicesModel.find({ isActive: true }).select("-servicesDetails")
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

export const editServices = async (req, res, next) => {
    const { id } = req.params
    const { servicesName, servicesDetails, serviceBackgroundImage } = req.body
    try {
        const exists = await stayciaServicesModel.findOne({
            _id: id
        })

        if (exists) {

            const existsServices = await stayciaServicesModel.findOne({
                servicesName
            })
            if (existsServices && existsServices._id.toString() == id) {
                let update = await stayciaServicesModel.findOneAndUpdate(
                    { _id: id },
                    { servicesName: servicesName, servicesDetails, serviceBackgroundImage },
                    { new: true }
                )
                res.status(200).json({
                    message: "success",
                    data: update
                })
            }

            else if (existsServices) {
                res.status(409).json({
                    message: `${servicesName} is exists`,
                })
            }
            else {
                let updateServices = await stayciaServicesModel.findOneAndUpdate(
                    { _id: id },
                    { servicesName: servicesName, servicesDetails, serviceBackgroundImage },
                    { new: true }
                )
                res.status(200).json({
                    message: "success",
                    data: updateServices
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

export const enableDisableServices = async (req, res, next) => {
    const { id } = req.params

    try {

        const exists = await stayciaServicesModel.findById(id)

        if (exists) {
            const ena_Dis_services = await stayciaServicesModel.findOneAndUpdate({ _id: id }, { isActive: !exists.isActive }, { new: true })

            res.status(200).json({
                message: "success",
                data: ena_Dis_services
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
