import {Schema,model} from 'mongoose'

const amenitiesSchema=new Schema({
    amenities:{
        type:String,
        required:true
    },
    isActive:{
        type:Boolean,
      
        default:true,
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now,
      },
    },{ timestamps: true })


    const amenitiesModel = model(
        "amenities",
        amenitiesSchema
      );
      export default amenitiesModel;