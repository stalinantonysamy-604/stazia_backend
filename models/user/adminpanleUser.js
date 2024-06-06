import bcrypt from "bcryptjs";
import { Schema, model } from "mongoose";
import { u } from "../../utilitis/configFile.js";



const userSchema = new Schema(
  {
    profile_pic: {
      type: String,
      default: u.defaultProfile,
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

    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },

    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  { timestamps: true }
);

const userModel = model("adminpanleuser", userSchema);
export default userModel;