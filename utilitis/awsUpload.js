import AWS from "aws-sdk";
import crypto from "crypto";
import { u} from "../utilitis/configFile.js";
import path from "path";
AWS.config.update({
  accessKeyId: u.awsaccessKeyId,
  secretAccessKey: u.awssecretAccessKey,
  region: "me-south-1", // e.g., 'us-east-1'
});
import fs from "fs";

const awsUploadImage = async (bucketName, file) => {
  // console.log("bucketNamebucketName", bucketName, file);

  const s3 = new AWS.S3();
  //   const fileStream = fs.createReadStream(filePath);

  // Upload the file to S3
  const filename =
    crypto.pseudoRandomBytes(16).toString("hex") +
    path.extname(file.originalname);
  const params = {
    Bucket: bucketName,
    Key: filename, // Use the original file name as the S3 object key
    Body: file.buffer, // The file content
    // region: "Bahrain",
  };

  return new Promise((resolve, reject) => {
    s3.upload(params, (err, data) => {
      if (err) {
        reject(err);
      } else {
        console.log(data,"gfdgf", file.mimetype.split("/"));
        let values = {
          url: data.Location,
          mediaType: file.mimetype.split("/")[0],
          mediaformat: file.mimetype.split("/")[1],
          fieldname: file?.fieldname ? file?.fieldname : "",
        };
        resolve(values); // Returns the publicly accessible URL of the uploaded image
      }
    });
  });
};


export { awsUploadImage };
