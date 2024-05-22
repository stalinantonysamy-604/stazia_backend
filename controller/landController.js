//import land controller page
import mongoose from "mongoose";
import landModels from "../models/landModel.js";
const objectId = mongoose.Types.ObjectId
//add land
const addLand = async (req, res) => {
    console.log(req.body, "llll");
    try {
        const { userName,
            title,
            description,
            types,
            price,
            area,
            rooms,
            address,
            countyState,
            city,
            neighbourhood,
            zipCode,

            propertyId,
            propertyASize,
            sizePrefix,
            landArea,
            bedrooms,
            bathrooms,
            garages,
            garagaeSize,
            yearBuild,
            videoUrl,
            amenities,
            propertyImage,
            attachments,
            planDescription,
            planBedrooms,
            planBathrooms,
            planPrice,
            planPostfix,
            planSize,
            planImage,

            commission,
            categoryies


        } = req.body



        const landData = await landModels.create({
            userId: userName,
            propertyTitle: title,
            description,
            type: types,
            category: categoryies,
            price,
            commission,
            area,
            rooms,
            address,
            state: countyState,
            city,
            neighbourhood,
            zip: zipCode,
            country:'Dubai',
            propertyId,
            areaSize: propertyASize,
            sizePrefix,
            landArea,
            bedrooms,
            bathrooms,
            garage: garages,
            garagaeSize,
            yearBuilt: yearBuild,
            videoUrl,
            amenities,
            propertyImage,
            attachments,
            planDescription,
            planBedrooms,
            planBathrooms,
            planPrice,
            pricePostfix: planPostfix,
            planSize,
            planImage,
            commission

        })

        if (landData) {

            return res.status(200).json({ message: 'success ' })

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
        const { search } = req.query;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;
        const total = await landModels.find().countDocuments()
        let query = {};
        if (search) {
            query = { propertyTitle: new RegExp(search, "i") };
            const landModelsData = await landModels.find(query).populate('userId').populate('type').populate('category').populate('amenities')
                .skip(skip)
                .limit(limit)
                .exec();
            if (landModelsData.length == 0) {


                return res.status(404).json({ message: 'No data found', success: false });

            } else {

                console.log(landModelsData);
                return res.status(200).json({ data: landModelsData, success: true, total });
            }
        }
        const landModelsData = await landModels.find(query).populate('userId').populate('type').populate('category').populate('amenities')
            .skip(skip)
            .limit(limit)
            .exec();



        if (landModelsData.length > 0) {
            return res.status(200).json({ data: landModelsData, total, success: true });
        } else {
            return res.status(404).json({ message: 'No data found', success: false });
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
            return res.status(200).json({ data: landData });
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

export { addLand, findAllLand, findAllLandByUserId, addreview };