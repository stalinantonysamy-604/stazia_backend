//import land controller page
import mongoose from "mongoose";
import landModels from "../models/landModel.js";
// const objectId = mongoose.Types.ObjectId
import  {ObjectId}  from 'mongodb' // Ensure ObjectId is imported from 'mongodb'

//add land
const addLand = async (req, res) => {
  
    try {
        const {
          name,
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
          categoryies,
        } = req.body;




        const landData = await landModels.create({
          userId: name,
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
          country: "Dubai",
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
          commission,
        });

        if (landData) {

            return res.status(200).json({ message: 'success ' })

        } else {
            return res.status(402).json({ message: 'Please check the field' })
        }


       




    } catch (error) {

        console.log(error);

        return res.status(500).json({ message: error.message })

    }
}

//add land


//find all land 

const findAllLand = async (req, res) => {
  console.log(req.query);
  console.log("working ma");

  let { limit, search, page } = req.query;
  limit = parseInt(limit, 10) || 10; // Default to 10 items per page if not specified
  page = parseInt(page, 10) || 1; // Default to page 1 if not specified

  console.log(limit, search, page);

  try {
    let getdata;
    let getlength;

    if (!search) {
      getlength = await landModels.countDocuments();
      getdata = await landModels
        .find()
        .skip(page > 0 ? (page - 1) * limit : 0)
        .limit(limit)
        .exec();
    } else {
      const searchCriteria = {
        $or: [
          { propertyTitle: { $regex: search, $options: "i" } },
          { area: { $regex: search, $options: "i" } },
          { address: { $regex: search, $options: "i" } },
        ],
      };
      getlength = await landModels.find(searchCriteria).countDocuments();
      getdata = await landModels
        .find(searchCriteria)
        .skip(page > 0 ? (page - 1) * limit : 0)
        .limit(limit)
        .exec();
    }

    console.log(getdata.length);

    return res
      .status(200)
      .json({ status: "success", data: getdata, length: getlength });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal server error" });
  }
};

const findOneLandDetails = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(req.params);
    const landData = await landModels
      .findById(id)
      .populate({ path: "userId", select: "userEmail name" })
      .populate("type")
      .populate("category")
      .populate("amenities");

    if (landData) {
      return res.status(200).json({ data: landData });
    } else {
      return res.status(401).json({ message: "No lands are available" });
    }
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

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
  let {_id:reviewUser} = req.user

  console.log("login",reviewUser)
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
    const { reviewTitle, description, ratingNumber } = req.body

    if (!ratingNumber) {
        return res.status(400).json({
            message: "Please select the ratingNumber"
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
            // console.log(existsLoginUserReview, "existsLoginUserReview")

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
                        $match: { _id:new  ObjectId(id) }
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
                        $match: { _id:new  ObjectId(id) }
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


//edit land

const editLand = async (req, res) => {
    try {

        const { id } = req.params; // Accessing id from the URL parameters

        const {
            name,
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
            categoryies,
            virtualTour,
            areaSizePostfix
        } = req.body;


        const updatedLandData = {
          userId: name,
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
          country: "Dubai",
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
          commission,
          virtualTour,
          areaSizePostfix,
        };

        // Assuming you have a function to find and update the land data by _id
        const updatedLand = await landModels.findOneAndUpdate({ _id: id }, updatedLandData, { new: true });

        if (updatedLand) {
            return res.status(200).json({ message: 'Land data updated successfully', data: updatedLand });
        } else {
            return res.status(404).json({ message: 'Land data not found' });
        }
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });
    }
}



const uiFindLand = async (req, res) => {
  console.log(req.query);

  const {
    startDate,
    endDate,
    location,
    propertyType,
    startPrice,
    endPrice,
    bedroom,
    bathroom,
    amenities,
    oldnew,
    startIndex,
    endIndex,
  } = req.query;

  console.log(startDate);
  const start = new Date(startDate);
  const end = new Date(endDate);

  console.log(typeof endIndex);
  console.log(typeof startIndex);

  const skip = parseInt(endIndex);
  const limit = parseInt(startIndex);

  console.log(oldnew, "working");

  const sorting = oldnew == "old" ? -1 : 1;

  try {
    if (
      (bedroom == "" &&
        bathroom == "" &&
        startDate == "" &&
        endDate == "" &&
        location == "" &&
        propertyType == "" &&
        startPrice == 0) ||
      ("" && endPrice == 20000) ||
      ("" && amenities == "" && oldnew == "")
    ) {
      const getlength = await landModels.find().countDocuments();

      const getdata = await landModels
        .find()
        .populate("type")
        .populate("userId")
        .populate("category")
        .populate("amenities")
        .sort({ createdAt: sorting })
        .skip(skip > 0 ? (skip - 1) * limit : 0)
        .limit(limit)
        .exec();
      return res
        .status(200)
        .json({ status: "success", data: getdata,startDate:startDate,endDate:endDate, length: getlength });
    }

    console.log(
      " luckycharm----------------------------------------------------------------------------------------------------------"
    );

    const query = {};
    if (propertyType) {
      query["type.property_type"] = { $in: propertyType.split(",") };
    }
    if (location) query.country = { $in: location.split(",") };
    if (startPrice && endPrice)
      query.price = { $gte: Number(startPrice), $lte: Number(endPrice) };
    if (bedroom) query.bedrooms = { $eq: Number(bedroom) };
    if (bathroom) query.bathrooms = { $eq: Number(bathroom) };
    if (amenities) {
      query[amenities.amenities] = { $all: amenities.split(",") };
    }

    let sortCriteria = {};

    // Handle sorting based on 'oldnew' parameter
    if (oldnew === "old") {
      sortCriteria.createdAt = 1; // ascending order
    } else if (oldnew === "recent") {
      sortCriteria.createdAt = -1; // descending order
    } else {
      // Default sorting behavior (if 'oldnew' is neither "old" nor "recent")

      sortCriteria.createdAt = 1; // Ascending order by default
    }

    if (startDate && endDate) {
      query.bookingDates = {
        $not: {
          $elemMatch: {
            $or: [
              { startDate: { $lt: end, $gte: start } },
              { endDate: { $lte: end, $gt: start } },
            ],
          },
        },
      };
    }

    const getdata = await landModels
      .find(query)
      .populate({
        path: "type",
        select: "property_type",
      })
      .populate("userId")
      .populate("category")
      .populate({
        path: "amenities",
        select: "amenities",
      })
      .sort({ createdAt: sorting })
      .skip(skip > 0 ? (skip - 1) * limit : 0)
      .limit(limit)
      .exec();

    const getlength = getdata.length;
    res
      .status(200)
      .json({ status: "success", data: getdata, startDate:startDate,endDate:endDate,length: getlength });
  } catch {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const land_id = async (req, res, next) => {
  const { page = 1, limit = 10, search='' } = req.query;

  const {id} = req.params
  try {

    const searchQuery = search ? { propertyType: new RegExp(search, 'i') } : {};
    const total =  await landModels.aggregate([
      {
        $match: {
          _id:new  ObjectId(id)
        }
      },
      {
        $project: {
          reviewCount: { $size: "$reviews" }
        }
      },
    ]);
    

    const exists = await landModels.aggregate([
      {
        $match:{
          _id: new ObjectId(id)
        }
      },{
        $project:{
          reviews:1
        }
      },{
        $unwind:"$reviews"
      },
      {
        $lookup: {
          from: "users", // Name of the users collection
          localField: "reviews.reviewUser",
          foreignField: "_id",
          as: "reviewUserDetails"
        }
      },
      {
        $unwind: "$reviewUserDetails"
      },
      {
        $project: {
          reviewId: "$reviews._id",
          reviewUserId: "$reviews.reviewUser",
          reviewIsActive: "$reviews.isActive",
          reviewTime: "$reviews.reviewTime",
          ratingNumber: "$reviews.ratingNumber",
          reviewUserName: "$reviewUserDetails.name", // Assuming 'name' is a field in the users collection
          reviewUserEmail: "$reviewUserDetails.email" // Assuming 'email' is a field in the users collection
        }
      },
      {
        $skip: (page - 1) * limit
      },
      {
        $limit: parseInt(limit)
      }
    ])
    if(exists) {
      res.status(200).json({
        message:"success",
        data:exists,
        total:total[0]?.reviewCount || 0,
        page,
        pages: Math.ceil((total[0]?.reviewCount || 0) / limit)
      })
    }

    else{
      res.status(400).json({
        message:"not exists"
      })
    }
  } catch (error) {
   res.status(500).json({
    message:error.message
   })
  }
}

export {
  addLand,
  findAllLand,
  findAllLandByUserId,
  addreview,
  uiFindLand,
  editLand,
  findOneLandDetails,
};