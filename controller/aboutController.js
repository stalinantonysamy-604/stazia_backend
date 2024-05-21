import aboutModel from "../models/aboutModel.js";



// Create a about
const createAbout = async (req, res) => {
    try {
        // Extract validated data from request body
        const {
            bannerImage,
            mainTitle,
            visionTitle,
            visonPoints,
            visionDescription,
            visionVideo,
            visionSubPoint,
            storyHead,
            storyImage,
            storyDescription,
            teamTitle,
            teamDescription,
            companyStaff,
            partnerTitle,
            partnerSubTitle,
            partnersLogo,
            chooseDetails,
            chooseHead,
            chooseSideHead

        } = req.body;



        // Create a new About instance with validated data
        const newAbout = new aboutModel({
            bannerImage,
            mainTitle,
            visionTitle,
            visonPoints,
            visionDescription,
            visionVideo,
            visionSubPoint,
            storyHead,
            storyImage,
            storyDescription,
            teamTitle,
            teamDescription,
            companyStaff,
            partnerTitle,
            partnerSubTitle,
            partnersLogo,
            chooseDetails,
            chooseHead,
            chooseSideHead,

        });



        // Save the new About document to the database
        const savedAbout = await newAbout.save();

        res.status(201).json({ message: 'About information added successfully!', data: savedAbout });
    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error.message });
    }
};



// find about 

// get about
const getAbout = async (req, res) => {
    try {
        const about = await aboutModel.find().exec()


        return res.status(201).json({ data: about })
    } catch (error) {
        return res.status(404).json({ error: 'Not found' });
    }
};

// get one data 

const getOneAbout = async (req, res) => {

    try {
        const { id } = req.params
        const abouts = await aboutModel.findById(id)

        // .populate('testimonial.userId').populate('testimonial.role')
        if (abouts) {
            return res.status(201).json({ data: abouts });

        }

    } catch (error) {
        console.log(error);
        res.status(404).json({ error: 'Not found' });
    }
}

// Update anabout documnet
const
    updateAbout = async (req, res) => {
        try {


            // Extract the ID parameter from the request URL
            const { id } = req.params;


            // Extract data from the request body
            const {
                bannerImage,
                mainTitle,
                visionTitle,
                visonPoints,
                visionDescription,
                visionVideo,
                visionSubPoint,
                storyHead,
                storyImage,
                storyDescription,
                teamTitle,
                teamDescription,
                companyStaff,
                partnerTitle,
                partnerSubTitle,
                partnersLogo,
                chooseDetails,
                chooseHead,
                chooseSideHead
            } = req.body;

            // Build an object for updating the About document
            const updateData = {
                bannerImage,
                mainTitle,
                visionTitle,
                visonPoints,
                visionDescription,
                visionVideo,
                visionSubPoint,
                storyHead,
                storyImage,
                storyDescription,
                teamTitle,
                teamDescription,
                companyStaff,
                partnerTitle,
                partnerSubTitle,
                partnersLogo,
                chooseDetails,
                chooseHead,
                chooseSideHead


            };

            // Update the existing About document by ID, and return the updated document
            const updatedAbout = await aboutModel.findByIdAndUpdate(
                id,
                updateData,
                { new: true }
            );

            // If an About document was updated, respond with the updated document
            if (updatedAbout) {
                return res.status(200).json({ message: 'About information updated successfully!', data: updatedAbout });
            } else {
                // If no document was found with the given ID, respond with a 404 error
                return res.status(404).json({ error: 'About information not found' });
            }
        } catch (error) {
            // Log the error (you might want to remove this log in production)
            console.log(error);

            // Respond with a 400 status code and the error message
            return res.status(400).json({ error: error.message });
        }
    };


// Delete an existing document
const deleteAbout = async (req, res) => {
    try {
        const { id } = req.params
        const aboutData = await aboutModel.findById(id)


        if (aboutData.isActive == true) {
            await aboutModel.findByIdAndUpdate(id, { isActive: false })
            const newAbout = await aboutModel.findById(id)

            return res.status(200).json({ data: newAbout })

        }
        else if (aboutData.isActive == false) {
            await aboutModel.findByIdAndUpdate(id, { isActive: true })
            const newAbout = await aboutModel.findById(id)
            return res.status(200).json({ data: newAbout })

        }
        else {
            return res.status(400).json({ message: 'Some error' })
        }



    } catch (error) {

        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });

    }
};

export { createAbout, getAbout, getOneAbout, updateAbout, deleteAbout }