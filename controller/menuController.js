import menuModel from "../models/menuModel.js"
import userModel from "../models/user/adminpanleUser.js"
import roleModel from "../models/roleModel.js";


export const createMenu = async (req, res, next) => {
    const { menu_type, menu_name, navigate_name, order, icon_name, level, is_navigate, createdby, parent } = req.body
    if (!menu_type) {
        return res.status(400).json({
            message: "Please enter menu_type"
        })
    }
    if (!menu_name) {
        return res.status(400).json({
            message: "Please enter menu_name"
        })
    }
    if (!navigate_name) {
        return res.status(400).json({
            message: "Please enter navigate_name"
        })
    }
    if (!order) {
        return res.status(400).json({
            message: "Please enter order"
        })
    }
    if (!icon_name) {
        return res.status(400).json({
            message: "Please enter icon_name"
        })
    }
    if (!level) {
        return res.status(400).json({
            message: "Please enter level"
        })
    }
    // if (!is_navigate) {
    //     return res.status(400).json({
    //         message: "Please enter is_navigate"
    //     })
    // }
    // if (!createdby) {
    //     return res.status(400).json({
    //         message: "Please enter createdby"
    //     })
    // }
    try {
        const findoneMenu = await menuModel.findOne({
            menu_name, level
        })

        if (findoneMenu) {
            res.status(409).json({
                message: `${menu_name, level} already exists`
            })
        }
        else {
            const value = {
                menu_type,
                menu_name,
                navigate_name,
                order,
                icon_name,
                level,
                is_navigate,
                // createdby,
                parent
            }
            const menuCreate = await menuModel.create(value)
            res.status(201).json({
                message: "success",
                data: menuCreate
            })
        }

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}


// Function to build the tree structure with ordering
function menucreateCategoies(categories, parent = null) {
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
      menu_id: cate._id,
      is_navigate: cate.is_navigate,
      navigate_name: cate.navigate_name,
      label: cate.menu_name,
      key: cate.id,
      icon: "rty",
      children: menucreateCategoies(categories, cate._id),
    });
  }
  return categoryList;
}


//erukatum
// function createCategoies(categories, parent = null) {
//   const categoryList = [];
//   let category;
//   if (parent == null) {
//     category = categories.filter((cat) => cat.parent == undefined);
//   } else {
//     category = categories.filter((cat) => cat.parent?.toString() == parent);
//   }
//   category.sort((a, b) => a.order - b.order);

//   for (let cate of category) {
//     console.log("Dddd", cate);
//     categoryList.push({
//       _id: cate._id,
//       parent: cate.parent,
//       menu_name: cate.menu_name,
//       order: cate.order,
//       is_m_create: cate.is_m_create,
//       is_m_view: cate.is_m_view,
//       is_m_update: cate.is_m_update,
//       is_m_delete: cate.is_m_delete,
//       menu_id: cate.menu_id,
//       is_navigate: cate.is_navigate,
//       navigate_name:cate.navigate_name,
//       children: createCategoies(categories, cate._id),
//     });
//   }
//   return categoryList;
// }

function createCategoies(categories, parent = null) {
  const categoryList = [];
  let category;

  if (parent == null) {
    category = categories.filter((cat) => cat.parent == null);
  } else {
    category = categories.filter((cat) => cat.parent?.toString() == parent);
  }

  category.sort((a, b) => a.order - b.order);

  for (let cate of category) {
    // Recursive call to get children categories
    const children = createCategoies(categories, cate._id);

    // Filter out categories that are not navigable and have no children
    if (cate.is_navigate || children.length > 0) {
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
        is_navigate: cate.is_navigate,
        navigate_name: cate.navigate_name,
        children: children,
      });
    }
  }
  return categoryList;
}
export const getAllMenu = async (req, res, next) => {
    try {
        const exists = await menuModel.find({
            isActive: true
        })
        // .select("is_m_create is_m_view is_m_update is_m_delete")
        if (exists.length > 0) {
            const catelist = await menucreateCategoies(exists);

            // const tree = buildTree(exists);
            // const menus = await menuModel.aggregate([
            //     // Match only active menus
            //     { $match: { isActive: true } },
            //     // Sort by the 'order' field
            //     { $sort: { order: 1 } },
            //     // Build the tree structure
            //     {
            //         $graphLookup: {
            //             from: "menudetails", // Your collection name
            //             startWith: "$_id",
            //             connectFromField: "_id",
            //             connectToField: "parent",
            //             as: "children",
            //             maxDepth: 5, // Maximum tree depth, adjust as needed
            //             depthField: "level"
            //         }
            //     },
            //     // Match top-level items (parent: null)
            //     { $match: { parent: null } }
            // ]);
            // const menus = await menuModel.aggregate([
            //     // Match only active menus
            //     { $match: { isActive: true } },
            //     // Sort by the 'order' field
            //     { $sort: { order: 1 } },
            //     // Build the tree structure
            //     {
            //         $graphLookup: {
            //             from: "menudetails", // Your collection name
            //             startWith: "$_id",
            //             connectFromField: "_id",
            //             connectToField: "parent",
            //             as: "children",
            //             maxDepth: 5, // Maximum tree depth, adjust as needed
            //             depthField: "level"
            //         }
            //     },
            //     // Unwind the children array
            //     { $unwind: { path: "$children", preserveNullAndEmptyArrays: true } },
            //     // Sort children by order
            //     { $sort: { "children.order": 1 } },
            //     // Group back to arrays
            //     {
            //         $group: {
            //             _id: "$_id",
            //             menu_type: { $first: "$menu_type" },
            //             menu_name: { $first: "$menu_name" },
            //             navigate_name: { $first: "$navigate_name" },
            //             parent: { $first: "$parent" },
            //             order: { $first: "$order" },
            //             icon_name: { $first: "$icon_name" },
            //             level: { $first: "$level" },
            //             is_navigate: { $first: "$is_navigate" },
            //             is_m_create: { $first: "$is_m_create" },
            //             is_m_view: { $first: "$is_m_view" },
            //             is_m_update: { $first: "$is_m_update" },
            //             is_m_delete: { $first: "$is_m_delete" },
            //             isActive: { $first: "$isActive" },
            //             isDelete: { $first: "$isDelete" },
            //             createdAt: { $first: "$createdAt" },
            //             updatedAt: { $first: "$updatedAt" },
            //             // __v: { $first: "$__v" },
            //             children: { $push: "$children" }
            //         }
            //     },
            //     // Sort the top-level items
            //     { $sort: { order: 1 } },
            //     // Match top-level items (parent: null)
            //     { $match: { parent: null } }
            // // ]);

            // console.log("catelist", catelist);
            res.status(200).json({
                message: "success",
                data: exists,
                catelist
                // menus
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


export const getAllrolebaseMenu = async (req, res, next) => {
    let loginid = req.user
    console.log("h", loginid)
    try {
        const exists = await userModel.findOne({
            _id: loginid,
            // isActive: true
        }).populate({
            path: "roleId",
            populate: {
                path: "menu_allowed_frontend.menu_id",
                model: "menudetails"
            },
            // select: "menu_allowed_frontend"
        })
        // .select("is_m_create is_m_view is_m_update is_m_delete")
        if (exists) {


            let newConcept =
              (await exists?.roleId?.menu_allowed_frontend
                ?.filter(
                  (item) =>
                    (item.is_m_create == true &&
                      item.menu_id.is_m_create == true) ||
                    (item.is_m_view == true && item.menu_id.is_m_view == true)
                )
                .map((items) => {
                  return {
                    //   items,
                    is_m_create: items.is_m_create,
                    is_m_view: items.is_m_view,
                    is_m_update: items.is_m_update,
                    is_m_delete: items.is_m_delete,
                    _id: items.menu_id._id,
                    menu_id: items.menu_id._id,
                    menu_type: items.menu_id.menu_type,
                    menu_name: items.menu_id.menu_name,
                    navigate_name: items.menu_id.navigate_name,
                    parent: items.menu_id.parent,
                    order: items.menu_id.order,
                    icon_name: items.menu_id.icon_name,
                    level: items.menu_id.level,
                    is_navigate: items.menu_id.is_navigate,
                  };
                })) || [];
            let newConcept2 =
                  (await exists?.roleId?.menu_allowed_frontend
                    ?.map((items) => {
                      return {
                        //   items,
                        is_m_create: items.is_m_create,
                        is_m_view: items.is_m_view,
                        is_m_update: items.is_m_update,
                        is_m_delete: items.is_m_delete,
                        _id: items.menu_id._id,
                        menu_id: items.menu_id._id,
                        menu_type: items.menu_id.menu_type,
                        menu_name: items.menu_id.menu_name,
                        navigate_name: items.menu_id.navigate_name,
                        parent: items.menu_id.parent,
                        order: items.menu_id.order,
                        icon_name: items.menu_id.icon_name,
                        level: items.menu_id.level,
                        is_navigate: items.menu_id.is_navigate,
                      };
                    })) || [];
                // console.log("newConcept",newConcept)

                const catelist2 = await createCategoies(newConcept);
                const catelist = await createCategoies(newConcept2);

            res.status(200).json({
              message: "success",
              data: newConcept,
              // newConcept,
              catelist,
              catelist2,
              roleDeatils: exists,
            });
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
export const getAllrolebaseMenu_two = async (req, res, next) => {
    let {roleid} = req.params
    console.log("h", roleid);
    try {
      const exists = await roleModel.findOne({
        _id: roleid,
        // isActive: true
      }).
          populate( {
            path: "menu_allowed_frontend.menu_id",
            model: "menudetails",
        
          // select: "menu_allowed_frontend"
        });
      //   .populate({
      //     path: "roleId",
      //     populate: {
      //       path: "menu_allowed_frontend.menu_id",
      //       model: "menudetails",
      //     },
      //     // select: "menu_allowed_frontend"
      //   });
      // .select("is_m_create is_m_view is_m_update is_m_delete")
      if (exists) {
        let newConcept =
          (await exists?.menu_allowed_frontend
            ?.filter(
              (item) =>
                (item.is_m_create == true &&
                  item.menu_id.is_m_create == true) ||
                (item.is_m_view == true && item.menu_id.is_m_view == true)
            )
            .map((items) => {
              return {
                //   items,
                is_m_create: items.is_m_create,
                is_m_view: items.is_m_view,
                is_m_update: items.is_m_update,
                is_m_delete: items.is_m_delete,
                _id: items.menu_id._id,
                menu_id: items.menu_id._id,
                menu_type: items.menu_id.menu_type,
                menu_name: items.menu_id.menu_name,
                navigate_name: items.menu_id.navigate_name,
                parent: items.menu_id.parent,
                order: items.menu_id.order,
                icon_name: items.menu_id.icon_name,
                level: items.menu_id.level,
                is_navigate: items.menu_id.is_navigate,
              };
            })) || [];
        let newConcept2 =
          (await exists?.menu_allowed_frontend?.map((items) => {
            return {
              //   items,
              is_m_create: items.is_m_create,
              is_m_view: items.is_m_view,
              is_m_update: items.is_m_update,
              is_m_delete: items.is_m_delete,
              _id: items.menu_id._id,
              menu_id: items.menu_id._id,
              menu_type: items.menu_id.menu_type,
              menu_name: items.menu_id.menu_name,
              navigate_name: items.menu_id.navigate_name,
              parent: items.menu_id.parent,
              order: items.menu_id.order,
              icon_name: items.menu_id.icon_name,
              level: items.menu_id.level,
              is_navigate: items.menu_id.is_navigate,
            };
          })) || [];
        // console.log("newConcept",newConcept)

        const catelist2 = await createCategoies(newConcept);
        const catelist = await createCategoies(newConcept2);

        res.status(200).json({
          message: "success",
          data: newConcept,
          // newConcept,
          catelist,
          catelist2,
          roleDeatils: exists,
        });
      } else {
        res.status(400).json({
          message: "not exists",
        });
      }
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}