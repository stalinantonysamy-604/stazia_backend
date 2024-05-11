import accessModels from "../models/AccessModel.js";




const addAcces = async (req, res) => {
    try {
        const { roleName, sideBarId } = req.body;
        console.log(req.body, 'kk');



        const accessData = {
            roleName,
            sideBarId
        };
        console.log(accessData);



        const newAccess = new accessModels(accessData);
        await newAccess.save();

        if (newAccess) {
            return res.status(200).json({ data:newAccess });
        }
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};








const viewAcces = async (req, res) => {
    try {
        const accessData = await accessModels.find().populate('sideBarId.sideBar').populate('roleName')

        if (accessData) {
            return res.status(200).json({ data:accessData })
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error })

    }
}

const updateAccess = async (req, res) => {
    try {
        const { id } = req.params;
        const { roleName, addAccess, viewAccess, editAccess, deleteAccess, excelAccess } = req.body;

        const accessData = await accessModels.findOneAndUpdate(
            { 'sideBarId.sideBar': id }, // Find by _id and sideBarId.sideBar
            {
                roleName,
                $set: {
                    'sideBarId.$.addAccess': addAccess,
                    'sideBarId.$.viewAccess': viewAccess,
                    'sideBarId.$.editAccess': editAccess,
                    'sideBarId.$.excelAccess': excelAccess,
                    'sideBarId.$.deleteAccess': deleteAccess

                }
            },
            { new: true }
        ).exec();

        if (accessData) {
            return res.status(200).json({ data:accessData });
        } else {
            return res.status(404).json({ message: 'Data not found' });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal Server Error' });
    }
};



export { addAcces, viewAcces, updateAccess }