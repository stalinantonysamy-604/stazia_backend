import {
    sellerRequest,
    acceptSellerRequest,
    getAllSellerList,
    rejectSellerRequest
} from
    "../controller/sellerRequestController.js";
import express from 'express'
const sellerRouter = express.Router()


//user sent the request to admin

sellerRouter.post('/user_request/:id', sellerRequest)


//admin accept the request
sellerRouter.post('/admin_accept/:id', acceptSellerRequest)

//admin get  the all seller list
sellerRouter.get('/seller_list', getAllSellerList)

//admin reject the request

sellerRouter.post('/admin_reject/:id', rejectSellerRequest)


export { sellerRouter }