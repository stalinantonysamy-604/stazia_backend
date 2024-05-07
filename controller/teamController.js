import teamModel from "../models/teamModel.js";

//add team member

const addTeamMember = async (req, res) => {
    try {
        const { staffName, staffPhoto, staffPosition, officeId, Phone, staffEmail, faceBookLink, twitterLink, instagramLink, linkedInLink,fax }
            = req.body
            console.log(req.body);
        if (!staffName || !staffPhoto || !staffPosition || !officeId || !Phone || !staffEmail||!fax) {
            return res.status(400).json({ message: 'Please fill all fields' })

        }
        const addMember = new teamModel({
            staffName, staffPhoto, staffPosition, officeId, Phone, staffEmail, faceBookLink, twitterLink, instagramLink, linkedInLink,fax
        })
        const saveMember = await addMember.save()
        res.status(201).json({ message: 'Team Member information added successfully!', data: saveMember });
    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error.message });

    }
}


//get all team members
const getAllTeamMebers = async (req, res) => {
    try {
        const teamData = await teamModel.find().exec()
        if (teamData) {
            return res.status(200).json({ data: teamData })

        } else {
            return res.status(400).json({ message: 'No Data Available' })
        }

    } catch (error) {
        console.log(error);
        return res.status(400).json({ error: error.message });

    }
}

//get one  team member
const findOneMember = async (req, res) => {
    try {
        const { id } = req.params
        const memberData = await teamModel.findById(id)
        if (memberData) {
            return res.status(200).json({ data: memberData })

        } else {
            return res.status(400).json({ message: 'No Data Available' })
        }

    } catch (error) {

        console.log(error);
        return res.status(400).json({ error: error.message });

    }
}

//edit team member
const editMember = async (req, res) => {
    try {
        const { id } = req.params

        const { staffName, staffPhoto, staffPosition, officeId, Phone, staffEmail, faceBookLink, twitterLink, instagramLink, linkedInLink,fax }
            = req.body

        const updateData = {

            staffName, staffPhoto, staffPosition, officeId, Phone, staffEmail, faceBookLink, twitterLink, instagramLink, linkedInLink,fax

        }

        const updatedMember = await teamModel.findByIdAndUpdate(
            id,
            updateData,
            { new: true }
        );


        if (updatedMember) {
            return res.status(200).json({ message: 'Member  information updated successfully!', data: updatedMember });
        } else {
            // If no document was found with the given ID, respond with a 404 error
            return res.status(404).json({ error: 'Member information not found' });
        }

    } catch (error) {

        console.log(error);
        return res.status(400).json({ error: error.message });


    }
}

//active updation of team member

const activeStatus = async (req, res) => {


    try {
        const { id } = req.params
        const teamData = await teamModel.findById(id)
        if (teamData.isActive == true) {
            await teamModel.findByIdAndUpdate(id, { isActive: false })
            const memberSatus = await teamModel.findById(id)
            console.log(memberSatus);
            return res.status(200).json({ data: memberSatus })

        }
        else if (teamData.isActive == false) {
            await teamModel.findByIdAndUpdate(id, { isActive: true })
            const memberSatus = await teamModel.findById(id)
            return res.status(200).json({ data: memberSatus })

        }
        else {
            return res.status(400).json({ message: 'Some error' })
        }



    } catch (error) {

        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });

    }


}

export {addTeamMember,getAllTeamMebers,findOneMember,editMember,activeStatus}