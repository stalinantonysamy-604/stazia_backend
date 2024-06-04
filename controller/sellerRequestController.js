import userModel from "../models/user/userModel.js";


//user sent to admin request
const sellerRequest = async (req, res) => {
    try {
        const { id } = req.params

        const userData = await userModel.findById(id)
        if (!userData) {
            return res.status(404).json({ message: 'No user' })

        }
        if (userData.sellerStaus == '2') {
            return res.status(409).json({ message: 'Request already sent to Admin Please wait' })

        }
        if (userData.sellerStaus == '0') {
            userData.sellerStaus = '2'
            userData.statusDate = Date.now()
            await userData.save()

            return res.status(200).json({ message: 'Successfully sent to Admin seller request' })

        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' })

    }
}


//admin get all selers list
const getAllSellerList = async (req, res) => {
    try {
        const userData = await userModel.find({
            sellerStaus: { $ne: '0' },
            roleId: '664b117314fe144c076865a0'
        });
        const count=await userModel.estimatedDocumentCount()
        console.log(count,"lll");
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

        if (userData.sellerStaus == '2') {
            userData.sellerStaus = '3'
            userData.statusDate = Date.now()
            await userData.save()

            return res.status(200).json({ message: 'Successfully Accept the seller request' })

        }
        if (userData.sellerStaus == '4') {
            userData.sellerStaus = '3'
            userData.statusDate = Date.now()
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

        if (userData.sellerStaus == '2') {
            userData.sellerStaus = '4'
            userData.statusDate = Date.now()
            await userData.save()

            return res.status(200).json({ message: 'Successfully reject the seller request' })


        }
        if (userData.sellerStaus == '3') {
            userData.sellerStaus = '4'
            userData.statusDate = Date.now()
            await userData.save()

            return res.status(200).json({ message: 'Successfully reject the seller request' })

        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' })

    }
}

export { sellerRequest, getAllSellerList, acceptSellerRequest, rejectSellerRequest }
