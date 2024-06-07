import {
  adminLogin,
  adminRegister,
  adminforgetPassword,
  adminverifyForgetPassword,
  adminnewPassword,adminchangePassword,
  userProfile,
  userProfileUpdate
} from "../controller/adminAuthController.js";

import express from 'express'
import { protectadmin } from "../middleware/protect.js";

const adminLoginRouter = express.Router()


import multer from "multer";
import { awsUploadImage } from '../utilitis/awsUpload.js';
import { u }  from '../utilitis/configFile.js'

// const upload = multer({ dest: "tmp/" });
const storage = multer.memoryStorage({
  destination: function (req, file, cb) {
    cb(null, "");
  },
});

const upload = multer({
  storage: storage,
});



adminLoginRouter.post(
  "/uploaduserProfileImage",
  // protectadmin,
  upload.single("userProfile"),
  async (req, res) => {
    // const { originalname, path } = req.file;
    console.log(req.file);
    const bucketName = u.userProfileBucket; // Replace with your S3 bucket name
    // const fileKey = `testingUpload/${originalname}`; // Modify the key as needed, this is the path in the bucket where the image will be stored
    if (!req.file) {
      return res.status(400).json({
        message: "please upload",
      });
    }
    try {
      const imageUrl = await awsUploadImage(bucketName, req.file);
      let restru = {
        url: imageUrl.url.split(".com")[1],
        mediaType: imageUrl.mediaType,
        fieldname: imageUrl.fieldname,
      };
      res.status(200).json({
        data: restru,
      });
    } catch (err) {
      console.error("Error uploading image:", err);
      res.status(500).json({ error: "Failed to upload image to AWS" });
    }
  }
);


adminLoginRouter.post(
  "/uploadMultiple",

  upload.array("uploadMultiples", 10),
  async (req, res) => {
    // const { originalname, path } = req.file;
    // console.log(req.files, "fizzzzzzzzzzzzle");
    const bucketName = u.service_about_whystaycia_Bucket; // Replace with your S3 bucket name
    // const fileKey = `testingUpload/${originalname}`; // Modify the key as needed, this is the path in the bucket where the image will be stored
    if (!req.files || req?.files?.length < 1) {
      return res.status(400).json({
        message: "Please upload the file",
      });
    }
    try {
      console.log(req.files);
      const uploader = (path) => awsUploadImage(bucketName, path);
      const urls = [];
      const files = req.files;
      for (const file of files) {
        //  const { path } = file;
        const newPath = await uploader(file);
        urls.push(newPath);
        //  fs.unlinkSync(path);
      }
      const images = urls.map((file) => {
        return {
          url: file.url.split(".com")[1],
          mediaType: file.mediaType,
          mediaformat: file.mediaformat,
          fieldname: file.fieldname,
        };
      });
      // const images = urls.map((file) => file);
      res.status(200).json({
        message: "success",
        success: true,
        data: images,
      });
    } catch (err) {
      console.error("Error uploading image:", err);
      res.status(500).json({ error: "Failed to upload image to AWS" });
    }
  }
);

//register admin
adminLoginRouter.post('/register',adminRegister)


//login admin
adminLoginRouter.post('/login',adminLogin)


//register admin


/* user forgetpassord*/
adminLoginRouter
  .post("/forgot_password", adminforgetPassword);

/* user forgetpassord*/

/* user verifyForgetPassword*/
adminLoginRouter
  .post("/verify_otp", adminverifyForgetPassword);

/* user verifyForgetPassword*/

/* user new password*/
adminLoginRouter
  .put("/newpassword", adminnewPassword);

  
adminLoginRouter.put("/adminchangePassword/:id", adminchangePassword);
adminLoginRouter.get("/user_profile/:id", userProfile);
adminLoginRouter.put("/user_profile_update/:id", userProfileUpdate);



export default adminLoginRouter