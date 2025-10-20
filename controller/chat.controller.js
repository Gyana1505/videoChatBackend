import { generateStreamToken } from "../stream/stream.js";

export const getStrimeToken=(req,res)=>{
    try {
        const token=generateStreamToken(req.user._id);
        res.status(200).json({token})
    } catch (error) {
        console.log("erron in stream token",error.message)
        res.status(500).json({message:"internal server error"})
    }
}