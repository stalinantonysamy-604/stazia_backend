import whyStayciaModel from "../models/whyStaycia.js";

//add whystaycia

const addWhystaycia = async (req, res) => {
    try {
        const { bannerImage, mainTitle, subTitle, whyStayciaPoints, whyStayciaVideo, guestImage, guestTitle, guestHouseDetails, hostImage, hostTitle, hostHouseDetails,
            whyStayciaTitle, whyStayciaSubTitle, chooseDetails, guestDescription, hostDescription } = req.body

        const newWhyStaycia = new whyStayciaModel({

            bannerImage, mainTitle, subTitle, whyStayciaPoints, whyStayciaVideo, guestImage, guestTitle, guestHouseDetails, hostImage, hostTitle, hostHouseDetails,
            whyStayciaTitle, whyStayciaSubTitle, chooseDetails, guestDescription, hostDescription

        })

        const saveWhyStaycia = await newWhyStaycia.save()


        res.status(201).json({ message: 'Why staycia information added successfully!', data: saveWhyStaycia });
    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error.message });


    }
}


//find why stacia

const findStaycia = async (req, res) => {

    try {
        const whyStayciaData = await whyStayciaModel.find().exec()

        if (whyStayciaData) {
            return res.status(200).json({ data: whyStayciaData })

        }
    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error.message });

    }
}

//find one data

const findOneStaycia = async (req, res) => {
    try {

        const { id } = req.params
        const whyStayciaData = await whyStayciaModel.findById(id)
        if (whyStayciaData) {
            return res.status(200).json({ data: whyStayciaData })
        }

    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error.message });
    }
}


//edit why staycia

const editWhyStaycia = async (req, res) => {
    try {

        const { id } = req.params
        console.log(id);
        const { bannerImage, mainTitle, subTitle, whyStayciaPoints, whyStayciaVideo, guestImage, guestTitle, guestHouseDetails, hostImage, hostTitle, hostHouseDetails,
            whyStayciaTitle, whyStayciaSubTitle, chooseDetails, guestDescription, hostDescription } = req.body
        const updateData = {
            bannerImage, mainTitle, subTitle, whyStayciaPoints, whyStayciaVideo, guestImage, guestTitle, guestHouseDetails, hostImage, hostTitle, hostHouseDetails,
            whyStayciaTitle, whyStayciaSubTitle, chooseDetails, guestDescription, hostDescription

        }
        console.log(req.params,"lll");


        const updatedWhystaycia = await whyStayciaModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );
        

        if (updatedWhystaycia) {
            return res.status(200).json({ message: 'Why staycia information updated successfully!', data: updatedWhystaycia });
        } else {

            return res.status(404).json({ error: 'About information not found' });
        }

    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error.message });

    }
}

//status updation
const updateStatus = async (req, res) => {
    try {
        const { id } = req.params
        const updateWhystayciaStatus = await whyStayciaModel.findById(id)
        if (updateWhystayciaStatus.isActive == true) {
            await whyStayciaModel.findByIdAndUpdate(id, { isActive: false })
            const newWhyStaycia = await whyStayciaModel.findById(id)

            return res.status(200).json({ data: newWhyStaycia })

        }
        else if (updateWhystayciaStatus.isActive == false) {
            await whyStayciaModel.findByIdAndUpdate(id, { isActive: true })
            const newWhyStaycia = await whyStayciaModel.findById(id)
            return res.status(200).json({ data: newWhyStaycia })

        }
        else {
            return res.status(400).json({ message: 'Some error' })
        }

    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error.message });

    }
}

export { addWhystaycia, findStaycia, findOneStaycia, editWhyStaycia, updateStatus }