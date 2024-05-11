//import land controller page
import mongoose from "mongoose";
import landModels from "../models/landModel.js";
const objectId = mongoose.Types.ObjectId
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

const findAllLandById = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(req.params);
        const landData = await landModels.find({ userId: id });
        console.log(landData);
        if (landData) {
            return res.status(200).json({ landData });
        } else {
            return res.status(401).json({ message: 'No lands are available' });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
};


const addreview = async (req, res, next) => {
    // reviews: [
    //     {
    //         reviewTitle:{
    //             type:String
    //         },
    //         description:{
    //             type:String
    //         },
    //         isActive:{
    //             type:Boolean,
    //             default:true
    //         },
    //         reviewTime:{
    //             type:Date,
    //         },
    //         ratingNumber:{
    //             Number
    //         }
    //     },
    // ],
    const { id } = req.params
    const { reviewTitle, description, ratingNumber, reviewUser } = req.body
      
    if (!ratingNumber) {
        return res.status(400).json({
            message: "Please select the rating"
        })
    }

    //  console.log(req.body,"akash",reviewTitle)
    try {

        // check land exists
        const exists = await landModels.findOne({ _id: id })
        if (exists) {


            const existsLoginUserReview = await landModels.findOne({
                _id: id,
                reviews: { $elemMatch: { reviewUser: reviewUser } }

            })
            console.log(existsLoginUserReview, "existsLoginUserReview")

            if (!existsLoginUserReview) {
                //add new review
                const addNewReview = await landModels.findOneAndUpdate({ _id: id }, {

                    $push: {
                        reviews: {
                            reviewTitle,
                            description,
                            reviewTime: new Date(),
                            ratingNumber,
                            reviewUser
                        }
                    }
                }, { new: true })


                const ratingCalculation = await landModels.aggregate([
                    {
                        $match: { _id: objectId.createFromHexString(id) }
                    },
                    {
                        $unwind: "$reviews"
                    },
                    {
                        $group:
                        {
                            _id: "$_id",
                            average: { $avg: "$reviews.ratingNumber" }
                        }
                    },

                ])
                const updateOverallRating = await landModels.findByIdAndUpdate(id, { overAllRating: ratingCalculation[0]?.average }, { new: true })
                res.status(200).json({
                    message: "success",
                    data: addNewReview,
                    ratingCalculation,
                    updateOverallRating
                })
            }

            else {
                //update old review

                // { $set: { "grades.$[elem].mean" : 100 } },
                // { arrayFilters: [ { "elem.grade": { $gte: 85 } } ] }
                const updateOldReview = await landModels.findOneAndUpdate({ _id: id }, {


                    "reviews.$[elem].reviewTitle": reviewTitle,
                    "reviews.$[elem].description": description,
                    "reviews.$[elem].reviewTime": new Date(),
                    "reviews.$[elem].ratingNumber": ratingNumber,

                }, {
                    arrayFilters: [{ "elem.reviewUser": reviewUser }],
                    new: true
                })
                const ratingCalculation = await landModels.aggregate([
                    {
                        $match: { _id: objectId.createFromHexString(id) }
                    },
                    {
                        $unwind: "$reviews"
                    },
                    {
                        $group:
                        {
                            _id: "$_id",
                            average: { $avg: "$reviews.ratingNumber" }
                        }
                    },

                ])
                const updateOverallRating = await landModels.findByIdAndUpdate(id, { overAllRating: ratingCalculation[0]?.average }, { new: true })
       

                res.status(200).json({
                    message: "success",
                    data: updateOldReview,
                    ratingCalculation,
                    updateOverallRating
                })
            }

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

export {
    addLand, findAllLand, findAllLandById, addreview
}