/*import role model*/
import roleModel from "../models/roleModel.js";

//mongo-sanitize for avoid sqlinjection
import sanitize from 'mongo-sanitize';

//***********create role ************//
const addRole = async (req, res) => {

    try {
        const { roleName } = req.body
        const roleNameExist = await roleModel.findOne({ roleName: { $regex: new RegExp('^' + roleName + '$', 'i') } });

        if (roleNameExist) {
            return res.status(400).json({ message: 'Role already exist' })

        }

        if (!roleName) {
            return res.status(401).json({ message: 'please fill fields' })

        }
        const roleModelData = await roleModel.create({
            roleName: sanitize(roleName)
        })
        if (roleModelData) {
            return res.status(200).json({ roleModelData })

        } else {
            return res.status(402).json({ message: 'Please check the field' })
        }

    } catch (error) {

        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })

    }

}

//***********find role ************//

const findRole = async (req, res) => {
    try {

        const roleData = await roleModel.find().exec()
        if (roleData) {
            return res.status(200).json({ roleData })

        } else {
            return res.status(402).json({ messge: 'No data ' })
        }

    } catch (error) {

        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })


    }
}
//***********find role ************//

//***********get role by id  ************//
const getRoleById = async (req, res) => {
    try {
        const { id } = req.params

        const roleData = await roleModel.findById(id)
        if (roleData) {
            return res.status(200).json({ roleData })

        } else {
            return res.status(402).json({ messge: 'No data ' })

        }

    } catch (error) {
        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })
    }
}


//***********get role by id  ************//


//***********update role by  id  ************//
const updateRole = async (req, res) => {
    try {
        const { id } = req.params
        const { roleName } = req.body;

        const roleData = await roleModel.findByIdAndUpdate(
            id,
            { roleName: sanitize(roleName) },
            { new: true }
        ).exec();

        if (roleData) {
            return res.status(200).json({ roleData });
        } else {
            return res.status(404).json({ message: 'Role not found' });
        }


    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });

    }
}

//***********update role by  id  ************//

//***********soft delete  role  ************//

const deleteRole = async (req, res) => {
    try {
        const { id } = req.params
        const roleData = await roleModel.findById(id)
        if (roleData.isActive == true) {
            await roleModel.findByIdAndUpdate(id, { isActive: false })
            const newRoleSatus = await roleModel.findById(id)
            console.log(newRoleSatus);
            return res.status(200).json({ newRoleSatus })

        }
        else if (roleData.isActive == false) {
            await roleModel.findByIdAndUpdate(id, { isActive: true })
            const newRoleSatus = await roleModel.findById(id)
            return res.status(200).json({ newRoleSatus })

        }
        else {
            return res.status(400).json({ message: 'Some error' })
        }



    } catch (error) {

        console.log(error);
        return res.status(500).json({ message: 'Internal server error' });

    }

}

//***********soft delete  role  ************//


export {
    addRole, findRole, getRoleById, updateRole, deleteRole
}