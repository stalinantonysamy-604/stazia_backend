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


export {userProfile}