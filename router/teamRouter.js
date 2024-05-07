import express from 'express'
import {addTeamMember,getAllTeamMebers,findOneMember,editMember,activeStatus} from '../controller/teamController.js'
const teamRouter=express.Router()

//add team member
teamRouter.post('/add_member',addTeamMember)


//find all team member
teamRouter.get('/get_member',getAllTeamMebers)


//find one  team member
teamRouter.get('/get_one_member/:id',findOneMember)

//edit team member
teamRouter.put('/edit_member/:id',editMember)

// status updation
teamRouter.patch('/active_member/:id',activeStatus)

export default teamRouter



