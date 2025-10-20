import TryCatch from "../middleware/trycatch.js";
import { User } from "../model/user.js";
import jwt from "jsonwebtoken"
import { upsertStreamUser } from "../stream/stream.js";

export const register=TryCatch(async(req,res)=>{
    const {email,password,name}=req.body;
    if (!email || !password || !name) {
        return res.status(400).json({message:"All fields are required"})
    }
    if (password.length<6) {
        return res.status(400).json({message:"Password should be 6 characters"})
        
    }
    let user=await User.findOne({email})
    if (user) {
         return res.status(400).json({message:"Email already present"})
     }
     const ind=Math.floor(Math.random()*100)+1;
     const avater=`https://avatar.iran.liara.run/public/${ind}`
     const newUser=await User.create({
        email,
        password,
        name,
        profilePic:avater
     })

     await upsertStreamUser({
        id:newUser._id,
        name:newUser.name,
        Image:newUser.profilePic || ""

     })
     console.log(`Stream user created for ${newUser._id}`)

     const token= jwt.sign({userId:newUser._id},process.env.JWT_SECRET_KEY,{
        expiresIn:"7d"
     })
     res.cookie("jwt",token,{
        maxAge:7*24*60*1000,
        httpOnly:true,
        sameSite:"strict",
        secure:process.env.NODE_ENV === "production"
     })
     res.status(201).json({newUser})
})

export const login=TryCatch(async(req,res)=>{
    const {email,password}=req.body;
    if (!email || !password) {
       return res.status(400).json({message:"All field are required"})
    }
    let user=await User.findOne({email});
    if (!user) {
       return res.status(400).json({message:"Register first"})
    }
    const isPasswordCorrect=await user.matchPassword(password)
    if (!isPasswordCorrect) {
        return res.status(400).json({message:"Wrong password"})
    }
    const token= jwt.sign({userId:user._id},process.env.JWT_SECRET_KEY,{
        expiresIn:"7d"
     })
     res.cookie("jwt",token,{
        maxAge:7*24*60*60*1000,
        httpOnly:true,
        sameSite: "none",
        secure:process.env.NODE_ENV === "production"
     })
     res.status(200).json({user})
})

export const logout=(req,res)=>{
   console.log("enter in log out")
   res.clearCookie("jwt");
   res.status(200).json({ success:true,message:"Logout successful"})
}

export const onBoard=TryCatch(async(req,res)=>{
   const userId=req.user._id
   const {name,bio,nativeLanguage,location}=req.body
   if (!name|| !bio || !nativeLanguage || !location) {
      return res.status(400).json({
         message:"all fild required"
      })
   }
   const update=await User.findByIdAndUpdate(userId,{
      ...req.body,
      isOnbord:true
   },{new:true})
   
   if (!update) {
      return res.status(404).json({message:"user can not be updated"})
   }

   await upsertStreamUser({
      id:update._id.toString(),
      name:update.name,
      image:update.profilePic || ""
   })
   console.log(`Stream user update after onboarding for ${update.name}`)
   res.status(200).json({success:true,update})


})