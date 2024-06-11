import roleModel from "../models/roleModel.js";
import mongoSanitize from 'mongo-sanitize';
import ExcelJS from 'exceljs';
import sanitize from "mongo-sanitize";



const flattenMenu = (nested) => {
  const flat = [];
  const flatten = (items) => {
    items.forEach((item) => {
      const { children, ...rest } = item;
      flat.push(rest);
      if (children && children.length > 0) {
        flatten(children);
      }
    });
  };
  flatten(nested);
  return flat;
};
const addRole = async (req, res) => {
    try {
      const { roleName, menu_allowed_frontend } = req.body;

      // Validate roleName
      if (!roleName) {
        return res.status(400).json({ message: "Please provide a role name" });
      }
      if (!menu_allowed_frontend || menu_allowed_frontend.length == 0) {
        return res
          .status(400)
          .json({ message: "Please provide a menu_allowed_frontend" });
      }

      // Check for existing role with case-insensitive comparison
      const existingRole = await roleModel.findOne({
        roleName: {
          $regex: new RegExp("^" + mongoSanitize(roleName) + "$", "i"),
        },
      });
      if (existingRole) {
        return res.status(400).json({ message: "Role already exists" });
      }
      let convert_old = menu_allowed_frontend
    //   let convert_old = await flattenMenu(menu_allowed_frontend);
      // console.log("convert_old", convert_old);

      // Create and save the role in MongoDB
      const newRole = await roleModel.create({
        roleName: mongoSanitize(roleName),
        menu_allowed_frontend: convert_old,
      });

      // Send successful response with the created role data
      return res.status(201).json({
        message: "Role created successfully",
        data: newRole,
      });
    } catch (error) {
        console.error('Error adding role:', error);
        return res.status(500).json({ message: error.message });
    }
};





//***********find role ************//

const findRole = async (req, res) => {
    try {

        const roleData = await roleModel.find().sort({
            createdAt: -1
        })
        if (roleData) {
            return res.status(200).json({ data: roleData })

        } else {
            return res.status(402).json({ message: "No data " });
        }

    } catch (error) {

        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })


    }
}
//***********find role ************//

//***********find showing without user and buyer role ************//
const findRolesAdmin = async (req, res) => {
    try {

        const roleData = await roleModel.find().where({ '_id': { $nin: ['662a002fcb93e7d267d887dd', '664b117314fe144c076865a0'] } })
console.log(roleData)
        if (roleData) {
            return res.status(200).json({ data: roleData })

        } else {
            return res.status(402).json({ message: "No data " });
        }

    } catch (error) {

        console.log(error);

        return res.status(500).json({ message: 'Internal server error' })


    }
}
//***********find showing without user and buyer role ************//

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
        const { roleName, menu_allowed_frontend } = req.body;
        // console.log("menu_allowed_frontend",menu_allowed_frontend)

        let convert_old = await flattenMenu(menu_allowed_frontend)
        const roleData = await roleModel.findByIdAndUpdate(
            id,
            {
                roleName: sanitize(roleName),

                menu_allowed_frontend: convert_old
            },
            { new: true }
        ).exec();

        if (roleData) {
            return res.status(200).json({ data: roleData, convert_old });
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
            return res.status(200).json({
              message: "success",

              data: newRoleSatus,
            });

        }
        else if (roleData.isActive == false) {
            await roleModel.findByIdAndUpdate(id, { isActive: true })
            const newRoleSatus = await roleModel.findById(id)
            return res.status(200).json({
                message:"success",
                data: newRoleSatus
            })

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
function createCategoies(categories, parent = null) {
    const categoryList = [];
    let category;
    if (parent == null) {
        category = categories.filter((cat) => cat.parent == undefined);
    } else {
        category = categories.filter((cat) => cat.parent?.toString() == parent);
    }
    category.sort((a, b) => a.order - b.order);

    for (let cate of category) {
        // console.log("Dddd", cate);
        categoryList.push({
            _id: cate._id,
            parent: cate.parent,
            menu_name: cate.menu_name,
            order: cate.order,
            is_m_create: cate.is_m_create,
            is_m_view: cate.is_m_view,
            is_m_update: cate.is_m_update,
            is_m_delete: cate.is_m_delete,
            menu_id: cate.menu_id,
            children: createCategoies(categories, cate._id),
        });
    }
    return categoryList;
}

const role_id_details_menu = async (req, res, next) => {
    const { id } = req.params
    try {
        const exists = await roleModel.findById(id).populate(
            {
                path: "menu_allowed_frontend.menu_id"
            }
        )
        if (exists) {

            let restructure = exists?.menu_allowed_frontend?.map(items => {
                return {
                    "is_m_create": items.is_m_create,
                    "is_m_view": items.is_m_view,
                    "is_m_update": items.is_m_update,
                    "is_m_delete": items.is_m_delete,
                    "menu_id": items.menu_id._id,
                    "_id": items.menu_id._id,
                    "menu_type": items.menu_id.menu_type,
                    "menu_name": items.menu_id.menu_name,
                    "navigate_name": items.menu_id.navigate_name,
                    "parent": items.menu_id.parent,
                    "order": items.menu_id.order,
                    "icon_name": items.menu_id.icon_name,
                    "level": items.menu_id.level,
                }
            }) || []
            // console.log("newConcept",newConcept)

            const catelist = await createCategoies(restructure);

            res.status(200).json({
                message: "success",
                data: catelist
            })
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
    addRole, findRole, getRoleById, updateRole, deleteRole, role_id_details_menu,findRolesAdmin
}