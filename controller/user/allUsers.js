import userModel from "../../models/user/userModel.js"

const allUsers=async(req,res)=>{
    try {
        const userData=await userModel.find().where({roleId:'664b117314fe144c076865a0'})
        if (!userData) {
            return res.status(400).json({message:'No Data'})
            
        }else{
            return res.status(200).json({data:userData})
        }
        
    } catch (error) {
        console.log(error);
        
    }
}


const allSubAdmin=async(req,res)=>{
    try {
        const subAdminData=await userModel.find().where({roleId:'664d8e12399146db634f038e'}).populate('roleId').exec()
        if (!subAdminData) {
            return res.status(400).json({message:'No Data'})
            
        }else{
            return res.status(200).json({data:subAdminData})
        }
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message:error.message})
        
    }
}   
const allSellers = async (req, res) => {
  try {
    const sellerData = await userModel.find({
      roleId: "664b117314fe144c076865a0",
      sellerStaus: "3",
    });
    if (sellerData) {
      return res.status(200).json({ data: sellerData });
    } else {
      return res.status(400).json({ message: "No data" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};    


export {allUsers,allSubAdmin,allSellers}