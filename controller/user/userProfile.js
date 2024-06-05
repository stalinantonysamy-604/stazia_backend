import userModel from "../../models/user/userModel.js";



const userProfile =async(req,res)=>{
    try {

        const {id}=req.params

        const userData=await userModel.findById(id).exec()
        if (userData) {
            return res.status(200).json({data:userData})
            
        }else{
            return res.status(401).json({message:'No user Data'})

        }
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:error.message})
        
    }
}
const userProfileUpdate = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, profile_pic } = req.body;

    const updatedUser = await userModel.findByIdAndUpdate(
      id,
      {
        name,
        userEmail: email,
        profile_pic,
      },
      { new: true, runValidators: true }
    );

    if (!updatedUser) {
      return res.status(404).json({ message: "No user found" });
    }

    return res
      .status(200)
      .json({ message: "User updated successfully", user: updatedUser });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export { userProfile, userProfileUpdate };