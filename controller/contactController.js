import contactModel from '../models/contactModel.js'


// contact form 
const createContact = async (req, res) => {
    try {
        console.log(req.body);
        const getdata = new contactModel(req.body)
        await getdata.save()
        res.status(200).json({ message: "success", data: getdata });
    }

    catch (error) {
        console.error('Error in creating review:', error);
        if (error.name === 'ValidationError') {
            return res.status(400).json({ error: 'Validation error', details: error.message });
        } else {
            return res.status(500).json({ error: 'Internal server error' });
        }
    }
}

// contact form 


//get contact detail in admin
const getAllContactDetails = async (req, res) => {


    // Destructure and parse query parameters
    let { itemperpage, search, pageclick } = req.query;
    itemperpage = parseInt(itemperpage, 10) || 10; // Default to 10 items per page if not specified
    pageclick = parseInt(pageclick, 10) || 1; // Default to page 1 if not specified

    console.log(itemperpage, search, pageclick);

    try {
        let getdata;
        let getlength;

        if (!search) {
            getlength = await contactModel.countDocuments();
            getdata = await contactModel.find()
                .skip(pageclick > 0 ? (pageclick - 1) * itemperpage : 0)
                .limit(itemperpage).populate('subject')
                .exec();
        } else {
            const searchCriteria = {
                $or: [
                    { name: { $regex: search, $options: 'i' } },
                    { phone: { $regex: search, $options: 'i' } },
                    { email: { $regex: search, $options: 'i' } },
                    { message: { $regex: search, $options: 'i' } },
                ]
            };
            getlength = await contactModel.find(searchCriteria).countDocuments();
            getdata = await contactModel.find(searchCriteria)
                .skip(pageclick > 0 ? (pageclick - 1) * itemperpage : 0)
                .limit(itemperpage).populate('subject')
                .exec();
        }

        res.status(200).json({ status: "success", data: getdata, length: getlength });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: 'Internal server error' });
    }
}
//get contact detail in admin

export { getAllContactDetails, createContact }