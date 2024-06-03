import roleModel from "../models/roleModel.js";
import mongoSanitize from 'mongo-sanitize';
import ExcelJS from 'exceljs';

const addRole = async (req, res) => {
  try {
    const { roleName,menu_allowed_frontend } = req.body;

    // Validate roleName
    if (!roleName) {
      return res.status(400).json({ message: 'Please provide a role name' });
    }
    if (!menu_allowed_frontend ||
        menu_allowed_frontend.length==0) {
        return res.status(400).json({ message: 'Please provide a menu_allowed_frontend' });
      }
  
    // Check for existing role with case-insensitive comparison
    const existingRole = await roleModel.findOne({ roleName: { $regex: new RegExp('^' + mongoSanitize(roleName) + '$', 'i') } });
    if (existingRole) {
      return res.status(400).json({ message: 'Role already exists' });
    }

    // Create and save the role in MongoDB
    const newRole = await roleModel.create({
      roleName: mongoSanitize(roleName),
      menu_allowed_frontend
    });

   

    // Send successful response with the created role data
    return res.status(201).json({ data:newRole });

  } catch (error) {
    console.error('Error adding role:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};



  

//***********find role ************//

const findRole = async (req, res) => {
    try {

        const roleData = await roleModel.find().exec()
        if (roleData) {
            return res.status(200).json({ data:roleData })

        } else {
            return res.status(402).json({ message: "No data " });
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
            return res.status(402).json({ message: "No data " });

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
            return res.status(200).json({ data:roleData });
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
            return res.status(200).json({ data:newRoleSatus })

        }
        else if (roleData.isActive == false) {
            await roleModel.findByIdAndUpdate(id, { isActive: true })
            const newRoleSatus = await roleModel.findById(id)
            return res.status(200).json({ data:newRoleSatus })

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