import menuBarModel from "../models/menuBarModel.js";
import accessModels from "../models/AccessModel.js";



const addSideBarMenu = async (req, res) => {
    const { sideBar, parentId } = req.body;

    try {
        // Create a new menu item with the provided sideBar
        const newMenu = new menuBarModel({ sideBar });

        if (parentId) {
            // Find the parent menu item by its ID
            const parentMenu = await menuBarModel.findById(parentId);

            if (!parentMenu) {
                // If parentMenu does not exist, save the newMenu as a standalone menu item
                await newMenu.save();
                return res.status(200).json({data:newMenu});
            }

            // If parentMenu exists, push the newMenu's ID to the parentMenu's children array
            parentMenu.children.push(newMenu._id);
            await parentMenu.save();
        }

        // Save the newMenu (either standalone or as a child)
        await newMenu.save();

        // Respond with the newly created menu item
        res.status(201).json({data:newMenu});
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Error adding menu item' });
    }
};




const viewSideBar = async (req, res) => {
    try {
        const { id } = req.params;
        const findRoles = await accessModels.findById(id).populate('sideBarId');
        if (!findRoles) {
            return res.status(404).json({ error: "No data found" });
        }




        const trueValues = findRoles.sideBarId.map(role => {
            const filteredRole = {};
            Object.entries(role.toObject()).forEach(([key, value]) => {
                if (value === true) {
                    filteredRole[key] = value;
                }
            });

            if (Object.keys(filteredRole).length > 0) {
                return {
                    filteredRole: filteredRole,
                    sidebarId: role.sideBar
                };
            }
            return null;
        }).filter(Boolean);

        const falseValues = findRoles.sideBarId.map(role => {
            const filteredRole = {};
            Object.entries(role.toObject()).forEach(([key, value]) => {
                if (value === false) {
                    filteredRole[key] = value;
                }
            });

            if (Object.keys(filteredRole).length > 0) {
                return {
                    filteredRole: filteredRole,
                    sidebarId: role.sideBar
                };
            }
            return null;
        }).filter(Boolean);



        return res.status(200).json({ trueValues, falseValues });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};



const findAllsideBar = async (req, res) => {
    try {
        // Find all menus, populate children, and store sidebar references
        const menuData = await menuBarModel.find().exec()
        console.log(menuData,"lll");
        if (menuData) {
            return res.status(201).json({menuData})
           
            
        }else{
            return res.status(400).json({message:'No Data'})
        }


    } catch (error) {
        console.error(error);
        return res.status(500).json({ error: "Internal Server Error" });
    }
};

  



















const editSideBar = async (req, res) => {
    try {

        const { id } = req.params
        const { sideBar } = req.body;

        const sideBarData = await menuBarModel.findByIdAndUpdate(
            id,
            { sideBar },
            { new: true }
        ).exec();

        if (sideBarData) {
            return res.status(200).json({ sideBarData });
        } else {
            return res.status(404).json({ message: 'Role not found' });
        }

    } catch (error) {
        console.log(error);

    }
}




export { addSideBarMenu, viewSideBar, findAllsideBar, editSideBar }