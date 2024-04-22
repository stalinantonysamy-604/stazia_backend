import amenitiesModel from "../models/amenitiesModels.js";


//mongo-sanitize for avoid sqlinjection
import sanitize from 'mongo-sanitize';

//add amenities 

const addAmenities = async (req, res) => {
    try {
        const { amenities } = req.body
        if (!amenities) {

            return res.status(401).json({ message: 'Please fill all fields' })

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
        const amenitiesData = await amenitiesModel.find().exec()
        if (amenitiesData) {
            return res.status(200).json({ amenitiesData })

        } else {
            return res.status(401).json({ message: 'No data' })
        }
    } catch (error) {

        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })


    }
}





//find amenities 


//get amenities by id
const amenitiesById = async (req, res) => {
    try {
        const { id } = req.params

        const amenitiesData = await amenitiesModel.findById(id)
        if (amenitiesData) {
            return res.status(200).json({ amenitiesData })

        } else {
            return res.status(402).json({ messge: 'No data ' })

        }

    } catch (error) {
        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })
    }
}

//get amenities by id


//update amenities
const updateAmenities = async (req, res) => {
    try {
        const { id } = req.params
        const { amenities } = req.body;

        const amenitiesData = await amenitiesModel.findByIdAndUpdate(
            id,
            { amenities: sanitize(amenities) },
            { new: true }
        ).exec();

        if (amenitiesData) {
            return res.status(200).json({ amenitiesData });
        } else {
            return res.status(404).json({ message: 'Role not found' });
        }


    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });

    }
}

//update amenities


//soft delete amenities
const deleteAmenities = async (req, res) => {
    try {
        const { id } = req.params
        const amenitiesData = await amenitiesModel.findById(id)
        if (amenitiesData.isActive == true) {
            await amenitiesModel.findByIdAndUpdate(id, { isActive: false })
            const newAmenitiesSatus = await amenitiesModel.findById(id)
            console.log(newAmenitiesSatus);
            return res.status(200).json({ newAmenitiesSatus })

        }
        else if (amenitiesData.isActive == false) {
            await amenitiesModel.findByIdAndUpdate(id, { isActive: true })
            const newAmenitiesSatus = await amenitiesModel.findById(id)
            return res.status(200).json({ newAmenitiesSatus })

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


export{
    addAmenities,findAmneties,amenitiesById,updateAmenities,deleteAmenities
}