import express from 'express'
//import role controller page
import { addRole, findRole, getRoleById, updateRole, deleteRole,role_id_details_menu,findRolesAdmin} from '../controller/roleController.js'
const roleRouter = express()

/*create role*/
roleRouter.post('/add_role', addRole)
/*create role*/

/*find role*/

roleRouter.get('/all_role', findRole)

/*find role*/

/*find adminrole*/

roleRouter.get('/admin_all_role', findRolesAdmin)

/*find role*/



/*find by id role*/
roleRouter.get('/get_role/:id',getRoleById)
/*find by id role*/

/*update role  by id */
roleRouter.patch('/update_role/:id',updateRole)

/*update role  by id */

/*delete role  by id */
roleRouter.put('/role_status/:id',deleteRole)
/*delete role  by id */

roleRouter.get("/role_id_details_menu/:id",role_id_details_menu)

export default roleRouter

