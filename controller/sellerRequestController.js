import userModel from "../models/user/userModel.js";
//admin get all selers list
const getAllSellerList = async (req, res) => {
    try {
        const userData = await userModel.find({
            "seller_request_details.sendStatus": { $ne: '0' },
            roleId: '664b117314fe144c076865a0'
        });
        const count = await userModel.countDocuments()
        console.log(count, "lll");
        if (userData.length == 0) {
            return res.status(400).json({ message: 'No Data' })

        }
        return res.status(200).json({ data: userData })

    } catch (error) {

        console.log(error);
        return res.status(500).json({ message: 'Internal server error' })

    }
}
// admin accept the user request
const acceptSellerRequest = async (req, res) => {
    try {
        const { id } = req.params

        const userData = await userModel.findById(id)
        if (!userData) {
            return res.status(404).json({ message: 'No user' })

        }

        if (userData.seller_request_details.sendStatus == '1') {
            userData.seller_request_details.sendStatus = '2'
            userData.seller_request_details.sendDate = Date.now()
            await userData.save()

            return res.status(200).json({ message: 'Successfully Accept the seller request' })

        }
        if (userData.seller_request_details.sendStatus == '3') {
            userData.seller_request_details.sendStatus = '2'
            userData.seller_request_details.sendDate = Date.now()
            await userData.save()

            return res.status(200).json({ message: 'Successfully Accept the seller request' })

        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' })

    }
}
// admin reject the user request
const rejectSellerRequest = async (req, res) => {
    try {
        const { id } = req.params

        const userData = await userModel.findById(id)
        if (!userData) {
            return res.status(404).json({ message: 'No user' })

        }

        if (userData.seller_request_details.sendStatus == '1') {
            userData.seller_request_details.sendStatus = '3'
            userData.seller_request_details.sendDate = Date.now()
            await userData.save()

            return res.status(200).json({ message: 'Successfully reject the seller request' })


        }
        if (userData.seller_request_details.sendStatus == '2') {
            userData.seller_request_details.sendStatus = '3'
            userData.seller_request_details.sendDate = Date.now()
            await userData.save()

            return res.status(200).json({ message: 'Successfully reject the seller request' })

        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' })

    }
}


export const sellerRequest = async (req, res, next) => {
    const { id } = req.params
    // 1.user exists
    // 2. user status --->0 || 3 --->send reuest
    // 3. status 1--->Already send
    try {
        const exists = await userModel.findById(id)

        if (exists) {
            if (exists.seller_request_details.sendStatus == "0" || exists.seller_request_details.sendStatus == "3") {


                const sendRequest = await userModel.findByIdAndUpdate(id, {
                    "seller_request_details.sendStatus": "1",
                    "seller_request_details.sendDate": Date.now()

                }, { new: true })
                res.status(200).json({
                    message: "Request Send Successfully"
                })
            }

            else if (exists.seller_request_details.sendStatus == "1") {

                res.status(409).json({
                    message: "Already Request Sent. Waiting for admin approval"
                })
            }
        } else {
            res.status(400).json({
                message: "user not exists"
            })
        }


    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message })

    }
}

export const getSellerAllRequestList = async (req, res, next) => {
    const { page = 1, limit = 10, search = '', isActive = true } = req.query;

    try {
        const searchQuery = {
            isActive: true,
            "seller_request_details.sendStatus": "1",
            ...(search && { name: new RegExp(search, 'i') })
        };
        const total = await userModel.countDocuments(searchQuery);
        const exists = await userModel.find(searchQuery)
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        // const exists = await userModel.find({ isActive: true, "seller_request_details.sendStatus": "1" })

        if (exists.length > 0) {
            res.status(200).json({
                message: "success",
                data: exists,
                total,
                page,
                pages: Math.ceil(total / limit)
            })
        }

        else {
            res.status(200).json({
                message: "not exists"
            })
        }

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const accept_reject_sellerRequest = async (req, res, next) => {

    const { id } = req.params
    const { adminStatus } = req.body

    if (!adminStatus) {
        return res.status(400).json({
            message: "Please enter adminStatus"
        })
    }
    // 1. user exits
    // 2. user req status --> pending ---> accept || reject
    // 3. accpet || reject --> change the status and time
    try {

        const exists = await userModel.findById(id)
        console.log("sathish", exists)
        if (exists) {

            if (exists.seller_request_details.sendStatus == "1" || exists.seller_request_details.sendStatus == "3") {

                if (adminStatus == "2") {
                    let updateStatus = await userModel.findOneAndUpdate({ _id: id }, {
                        "seller_request_details.sendStatus": adminStatus,
                        "seller_request_details.sendDate": Date.now(),
                        "seller_request_details.seller_account": true


                    }, { new: true })

                    res.status(200).json({
                        message: "Approved Suceesfully"
                    })


                }

                else if (adminStatus == "3") {
                    let updateStatus = await userModel.findOneAndUpdate({ _id: id }, {
                        "seller_request_details.sendStatus": adminStatus,
                        "seller_request_details.sendDate": Date.now(),
                        "seller_request_details.seller_account": false
                    }, { new: true })

                    res.status(200).json({
                        message: "Rejected Suceesfully",

                    })

                }
            }
            else {
                res.status(400).json({
                    message: "Request not valid"
                })
            }
        }

        else {
            res.status(400).json({
                message: "User not exists"
            })
        }

    } catch (error) {

        res.status(500).json({
            message: error.message
        })

    }
}

export const getSellerListPagination = async (req, res, next) => {
    const { page = 1, limit = 10, search = '', isActive = true } = req.query;

    try {
        const searchQuery = {
            isActive: true,
            "seller_request_details.sendStatus": "2",
            ...(search && { name: new RegExp(search, 'i') })
        };
        const total = await userModel.countDocuments(searchQuery);
        const exists = await userModel.find(searchQuery)
            .skip((page - 1) * limit)
            .limit(parseInt(limit));

        // const exists = await userModel.find({ isActive: true, "seller_request_details.sendStatus": "1" })

        if (exists.length > 0) {
            res.status(200).json({
                message: "success",
                data: exists,
                total,
                page,
                pages: Math.ceil(total / limit)
            })
        }

        else {
            res.status(200).json({
                message: "not exists"
            })
        }

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


export const getSellerList = async (req, res, next) => {
    try {
        const exists = await userModel.find({
          isActive: true,
          "seller_request_details.sendStatus": "2",
        });
        if (exists.length > 0) {
            res.status(200).json({
                message: "success",
                data: exists
            })
        }
        else {
            res.status(200).json({
                message: "not exists"
            })
        }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

export const enable_disbale_seller_account = async (req, res, next) => {
    const { id } = req.params
    try {
        const exists = await userModel.findById(id)
        if (exists) {
            const ena_dis = await userModel.findByIdAndUpdate(id, { "seller_request_details.seller_account": !exists.seller_request_details.seller_account }, { new: true })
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

export { getAllSellerList, acceptSellerRequest, rejectSellerRequest }
