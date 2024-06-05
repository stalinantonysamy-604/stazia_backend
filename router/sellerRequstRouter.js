import express from 'express'

const sellerRouter = express.Router()

import {acceptSellerRequest,getAllSellerList,rejectSellerRequest,sellerRequest, getSellerAllRequestList, accept_reject_sellerRequest} from"../controller/sellerRequestController.js";

//admin accept the request
sellerRouter.post('/admin_accept/:id', acceptSellerRequest)
//admin get  the all seller list
sellerRouter.get('/seller_list', getAllSellerList)
//admin reject the request
sellerRouter.post('/admin_reject/:id', rejectSellerRequest)




sellerRouter.post('/sellerRequest/:id',sellerRequest)
sellerRouter.get('/getSellerAllRequestList',getSellerAllRequestList)
sellerRouter.put('/accept_reject_sellerRequest/:id',accept_reject_sellerRequest)

export default sellerRouter 