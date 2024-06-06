import bcrypt from "bcryptjs";
import { Schema, model } from "mongoose";

import { u } from "../../utilitis/configFile.js";

const userSchema = new Schema(
  {
    seller_request_details: {
      sendDate: {
        type: Date,
      },
      sendStatus: {
        type: String,
        enum: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
        // 0->initial user ,  1->pending request ,2--> accpet ,3-->reject
        default: "0",
      },
      seller_account:{
        type:Boolean,
        default:false
      },
    },
    sellerStaus: {
      type: String,
      enum: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
      // 0->initial user , 1->send 2->pending request ,3--> accpet ,4-->reject
      default: "0",
    },
    profile_pic: {
      type: String,
      default: u.defaultProfile,
    },
    account_type: {
      type: String,
      default: "0", //0--->Manual , 1--->Google , 2--->Facebook
    },

    name: {
      type: String,
      // required: true,
    },
    userEmail: {
      type: String,
      required: true,
      unique: true,
    },

    jti: {
      type: String,
    },

    password: {
      type: String,

      min: 8,
    },
    userOtp: {
      type: Number,
    },
    roleId: {
      type: Schema.Types.ObjectId,

      ref: "roles",
      required: true,
    },

    isBlocked: {
      type: Boolean,
      required: true,
      default: false,
    },

    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    isActive:{
      type:Boolean,
      default:true
    },
  },
  { timestamps: true }
);

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) {
//     return next();
//   }
//   const salt = await bcrypt.genSalt(10);
//   this.password = await bcrypt.hash(this.password, salt);
//   next();
// });

// Define the model using the model function and export it
const userModel = model("user", userSchema);
export default userModel;
