import  mongoose,{ Schema, model } from 'mongoose';


const menuSchema = new Schema({
    name: String,
    parentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Sample' }, // Reference to parent menu
    children: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Sample' }] // Array of child menus
  });
  



const sampleModel = model('Sample', menuSchema); // Use consistent capitalization for model name

export default sampleModel;
