import bcrypt from "bcryptjs";
import { Schema, model } from "mongoose";



const userSchema = new Schema(
  {
    userName: {
      type: String,
      required: true,
    },
    userEmail: {
      type: String,
      required: true,
      unique: true,
    },
    userPhone: {
      type: Number,
      
    },
    jti: {
      type: String,
    },
    facebookId:{
      type: String,

    },
    password: {
      type: String,
        
      min: 8
    },
    userOtp: {
      type: Number
    },

    isBlocked: {
      type: Boolean,
      required: true,
      default: false
    },role:{
      type:String,
      

    },





    createdAt: {
      type: Date,
      required: true,
      default: Date.now,
    }

  },
  { timestamps: true }
);

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Define the model using the model function and export it
const userModel = model(
  "user",
  userSchema
);
export default userModel;