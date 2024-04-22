import aboutModel from "../models/aboutModel.js";



// Create a about
const createAbout = async (req, res) => {
    try {
        console.log(req.body);

        // Extract validated data from request body
        const {
            bannerImage,
            visionDescription,
            visionVideo,
            storyDescription,
            storyImage,
            employeeName,
            employeeImage,
            employeePosition,
          
        } = req.body;

        const companyStaff = [{ employeeName, employeeImage, employeePosition }];



        // Create a new About instance with validated data
        const newAbout = new aboutModel({
            bannerImage,
            visionDescription,
            visionVideo,
            storyDescription,
            storyImage,
            companyStaff,
            // testimonial: { userId, description, role },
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
        const about = await aboutModel.find()
        // .populate('testimonial.userId').populate('testimonial.role').exec()
        console.log(about);
        return res.status(201).json({ about })
    } catch (error) {
        return res.status(404).json({ error: 'Not found' });
    }
};

// get one data 

const getOneAbout = async (req, res) => {
    console.log(req.params);
    try {
const {id}=req.params
        const abouts = await aboutModel.findById(id)
        console.log(abouts);
        // .populate('testimonial.userId').populate('testimonial.role')
        if (abouts) {
            return res.status(201).json({ abouts });

        }

    } catch (error) {
        console.log(error);
        res.status(404).json({ error: 'Not found' });
    }
}

// Update anabout documnet
const updateAbout = async (req, res) => {
    try {
        // Log request body (you might want to remove this log in production)
        console.log(req.body);

        // Extract the ID parameter from the request URL
        const { id } = req.params;

        // Extract data from the request body
        const {
            bannerImage,
            visionDescription,
            visionVideo,
            storyDescription,
            storyImage,
            employeeName,
            employeeImage,
            employeePosition,
            userId,
            description,
            role
        } = req.body;

        // Build an object for updating the About document
        const updateData = {
            bannerImage,
            visionDescription,
            visionVideo,
            storyDescription,
            storyImage,
            companyStaff: [{ employeeName, employeeImage, employeePosition }],
            testimonial: { userId, description, role },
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
        const data = await aboutModel.findByIdAndDelete(id);
        if (data) {
            return res.status(204).json({ message: 'Data deleted success fully' });

        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

export { createAbout, getAbout, getOneAbout, updateAbout, deleteAbout }