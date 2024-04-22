import userModel from "../../models/user/userModel.js";



const userProfile =async(req,res)=>{
    try {

        const {id}=req.params

        const userData=await userModel.findOne({id}).exec()
        if (userData) {
            return res.statuse(200).json({userData})
            
        }else{
            return res.status(401).json({message:'No user Data'})

        }
        
    } catch (error) {
        console.log(error);
        return res.status(500).json({message:error.message})
        
    }
}


export {userProfile}