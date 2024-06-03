import amenitiesModel from "../models/amenitiesModels.js";


//mongo-sanitize for avoid sqlinjection
import sanitize from 'mongo-sanitize';

//add amenities 

const addAmenities = async (req, res) => {
    try {
        const { amenities } = req.body
        console.log(req.body);
        if (!amenities) {

            return res.status(401).json({ message: 'Please fill all fields' })

        }
        const existingAmenities = await amenitiesModel.findOne({ amenities: { $regex: new RegExp('^' + (amenities) + '$', 'i') } });
        if (existingAmenities) {
            return res.status(409).json({ message: 'Data Already exist ' });
        }
        const amenitiesData = await amenitiesModel.create({
            amenities
        })
        if (amenitiesData) {
            return res.status(200).json({ amenitiesData })

        } else {
            return res.status(401).json({ message: 'Please check' })
        }

    } catch (error) {

        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })




    }
}

//add amenities 


//find amenities 

const findAmneties = async (req, res) => {
    try {

        const amenitiesData = await amenitiesModel.find().where({ isActive: true }).exec();


        if (amenitiesData) {
            return res.status(200).json({ data: amenitiesData });
        } else {
            return res.status(401).json({ message: 'No data' });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}


const adminFindAmneties = async (req, res) => {
    try {

        const amenitiesData = await amenitiesModel.find().exec()
        if (amenitiesData) {
            return res.status(200).json({ data: amenitiesData })

        } else {
            return res.status(400).json({ message: 'No Data' })
        }


    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error', error: true });
    }
}




//find amenities 


//get amenities by id
const amenitiesById = async (req, res) => {
    try {
        const { id } = req.params

        const amenitiesData = await amenitiesModel.findById(id)
        if (amenitiesData) {
            return res.status(200).json({ data: amenitiesData })

        } else {
            return res.status(402).json({ message: 'No data ' })

        }

    } catch (error) {
        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })
    }
}

//get amenities by id


//update amenities
const updateAmenities = async (req, res) => {
    const { id } = req.params;
    const { amenities } = req.body;

    try {
        const existingAmenity = await amenitiesModel.findById(id);

        if (!existingAmenity) {
            return res.status(404).json({ message: "Amenity not found" });
        }

        // Check if the new amenities value already exists in another document
        const duplicateAmenity = await amenitiesModel.findOne({ amenities });

        if (duplicateAmenity && duplicateAmenity._id.toString() !== id) {
            console.log(`${amenities} already exists`);
            return res.status(409).json({ message: `${amenities} already exists` });
        }

        // Update the amenities
        existingAmenity.amenities = amenities;
        await existingAmenity.save();

        res.status(200).json({
            message: "Success",
            data: existingAmenity
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export default updateAmenities;


//update amenities


//soft delete amenities
const deleteAmenities = async (req, res) => {
    try {
        const { id } = req.params
        const amenitiesData = await amenitiesModel.findById(id)
        if (amenitiesData.isActive == true) {
            await amenitiesModel.findByIdAndUpdate(id, { isActive: false })
            const newAmenitiesSatus = await amenitiesModel.findById(id)

            return res.status(200).json({ data: newAmenitiesSatus })

        }
        else if (amenitiesData.isActive == false) {
            await amenitiesModel.findByIdAndUpdate(id, { isActive: true })
            const newAmenitiesSatus = await amenitiesModel.findById(id)
            return res.status(200).json({ data: newAmenitiesSatus })

        }
        else {
            return res.status(400).json({ message: 'Some error' })
        }



    } catch (error) {

        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });

    }

}

//soft delete amenities


//search amenties 
const searchAmneties = async (req, res) => {
    try {
        const { search } = req.body

        const query = new RegExp(search, "i", "g")

        const amenitiesData = await amenitiesModel.find({
            "$or": [
                { amenities: query }

            ]
        })



        return res.json({

            data: amenitiesData,
            success: true
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: error.message || error,
            error: true
        })

    }
}

export {
    addAmenities, findAmneties, amenitiesById, updateAmenities, deleteAmenities, adminFindAmneties, searchAmneties
}