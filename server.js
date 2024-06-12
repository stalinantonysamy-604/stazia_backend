import express from 'express'
import morgan from 'morgan'
import cors from 'cors'
import 'dotenv/config'
import helmet from "helmet";

import mongoSanitize from 'express-mongo-sanitize';

//  mongodb connection
import connectToDb from './connection/config.js';

/*import user router*/
import userRouter from "./router/user/userRouter.js";
/*import role router*/
import roleRouter from './router/roleRouter.js';

import landRouter from './router/landRouter.js';

import amenitiesRouter from './router/amenitiesRouter.js';
import usersData from './router/allUsersRouter.js'

import aboutRouter from './router/aboutRouter.js';
import whyStayciaRouter from './router/whyStayciaRouter.js';
 
import propertyCategoryRoute from "./router/propertyCategoryRoute.js"
import propertyTypeRoute from "./router/propertyTypeRoute.js"

import income_expense_Router from "./router/income_expense_Router.js"

import contactCategoryRouter from "./router/contactCategoryRouter.js"

import stayciaServicesRouter from "./router/stayciaServicesRouter.js"

import adminAuth from './router/adminAuth.js';

import subAdminRouter from './router/subAdminAuth.js';
import menuRouter from "./router/menuRouter.js"
import contactRouter from "./router/contactRouter.js";

import sellerRouter  from "./router/sellerRequstRouter.js";


import serviceEnquiryRouter from "./router/serviceEnquiryRouter.js"
import orderRouter from './router/orderRouter.js';
import bookingRouter from "./router/bookingRouter.js";

// const propertyCategoryRoute = require("./Routes/propertyCategoryRoute.js")
// const propertyTypeRoute = require ("./Routes/propertyTypeRoute.js")

//import teamRouter from './router/teamRouter.js';
const app = express();
const PORT = process.env.PORT


// get data from body 
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

connectToDb()
app.use(cors());
app.use(morgan('tiny'));
// Sanitize user input
app.use(mongoSanitize());
// Use Helmet!
app.use(helmet());




/*user route*/
app.use("/api/auth", userRouter);
/*user route*/


/*role route*/
app.use("/api/role", roleRouter);
/*user role*/

/*land route*/
app.use("/api/land", landRouter);
/*land role*/

/*amenities route*/
app.use("/api/amenities", amenitiesRouter);
/*amenities route*/


//seller request route
app.use("/api/request", sellerRouter)
app.use('/api/about', aboutRouter)

app.use('/api/whystaycia',whyStayciaRouter)

app.use("/api/propertyCategory", propertyCategoryRoute)
app.use("/api/propertyType", propertyTypeRoute)

app.use("/api/income_expense",income_expense_Router)

app.use("/api/contactCategory",contactCategoryRouter)

app.use("/api/stayciaServices",stayciaServicesRouter)

/*admin login route*/
app.use("/api/admin",adminAuth)
/*admin login route*/

/*admin user */
app.use("/api/user",usersData)
/*admin  route*/

//subadmin auth route
app.use("/api/subadmin",subAdminRouter)
//subadmin auth route
    
app.use("/api/menu",menuRouter)


app.use("/api/contact", contactRouter);

app.use("/api/serviceEnquiry",serviceEnquiryRouter)


app.use("/api/order",orderRouter)
app.use("/api/book", bookingRouter);

app.use("/", function (req, res) {
  res.status = 200;
  res.json({ status: "Welcome Staycia" });
});
//app.use('/api/team', teamRouter)
app.listen(PORT, () => {
    console.log(`PORT is ${PORT}` || 9080);
})