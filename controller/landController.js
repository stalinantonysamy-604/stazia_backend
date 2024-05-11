//import land controller page
import landModels from "../models/landModel.js";

//add land
const addLand = async (req, res) => {
    try {
        const { userId,
            propertyTitle,
            description,
            type,
            price,
            area,
            rooms,
            address,
            state,
            city,
            neighbourhood,
            zip,
            country,
            propertyId,
            areaSize,
            sizePrefix,
            landArea,
            bedrooms,
            bathrooms,
            garage,
            garagaeSize,
            yearBuilt,
            videoUrl,
            amenities,
            propertyImage,
            attachments,
            planDescription,
            planBedrooms,
            planBathrooms,
            planPrice,
            pricePostfix,
            planSize,
            planImage


        } = req.body
        

        if (!userId,
            !propertyTitle,
            !description,
            !type,
            !price,
            !area,
            !rooms,
            !address,
            !state,
            !city,
            !neighbourhood,
            !zip,
            !country,
            !propertyId,
            !areaSize,
            !sizePrefix,
            !landArea,
            !bedrooms,
            !bathrooms,
            !garage,
            !garagaeSize,
            !yearBuilt,
            !videoUrl,
            !amenities,
            !propertyImage,
            !attachments,
            !planDescription,
            !planBedrooms,
            !planBathrooms,
            !planPrice,
            !pricePostfix,
            !planSize,
            !planImage) {
            res.staus(400).json({ message: 'Please fill all fields' })

        }

        const landData = await landModels.create({
            userId,
            propertyTitle,
            description,
            type,
            price,
            area,
            rooms,
            address,
            state,
            city,
            neighbourhood,
            zip,
            country,
            propertyId,
            areaSize,
            sizePrefix,
            landArea,
            bedrooms,
            bathrooms,
            garage,
            garagaeSize,
            yearBuilt,
            videoUrl,
            amenities,
            propertyImage,
            attachments,
            planDescription,
            planBedrooms,
            planBathrooms,
            planPrice,
            pricePostfix,
            planSize,
            planImage

        })

        if (landData) {

            return res.status(200).json({ landData })

        } else {
            return res.status(402).json({ message: 'Please check the field' })
        }




    } catch (error) {

        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })

    }
}

//add land


//find all land 

const findAllLand = async (req, res) => {
    try {
        const landData = await landModels.find().populate('userId').exec()
        if (landData) {
            return res.status(200).json({ landData })

        } else {
            return res.status(402).json({ messge: 'No data ' })
        }
    } catch (error) {
        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })

    }
}

// fibd land by id 

const findAllLandByUserId = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(req.params);
        const landData = await landModels.find({ userId: id });
        
        if (landData) {
            return res.status(200).json({ data:landData });
        } else {
            return res.status(401).json({ message: 'No lands are available' });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};

const findAllLandById = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(req.params);
        const landData = await landModels.findById(id);
        
        if (landData) {
            return res.status(200).json({ data:landData });
        } else {
            return res.status(401).json({ message: 'No lands are available' });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};



export {
    addLand, findAllLand, findAllLandById,findAllLandByUserId
}