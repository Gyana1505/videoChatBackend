import TryCatch from "../middleware/trycatch.js";
import { FriendRequest } from "../model/friendRequest.js";
import { User } from "../model/user.js";

export const getRecommendeduser=TryCatch(async(req,res)=>{
      const currentUserId=req.user._id;
      const currentUser=req.user;
      const recommendentUser=await User.find({
        $and:[
           {_id:{$ne:currentUserId}},//exclude the current user
            {_id:{$nin:currentUser.friend}},//exclude current friend
            {isOnbord:true}
        ]
      })
      
      res.status(200).json(recommendentUser)
}) 


export const myFriend=TryCatch(async(req,res)=>{
    const user=await User.findById(req.user._id).select("friend").populate(
        "friend","name profilePic nativeLanguage ");
        res.status(200).json(user.friend);
})

export const sendRequest=TryCatch(async(req,res)=>{
  const myId=req.user._id;
  const {id}=req.params;
  if (myId == id) {
    return res.status(400).json({message:"you can not send friend request to yourself"});
  }
  const recipientId=await User.findById(id);
  if (!recipientId) {
    return res.status(404).json({message:"User not found "})
  }
  if (recipientId.friend.includes(myId)) {
    return res.status(404).json({message:"You are already friends "})
  }
  const existingRequest=await FriendRequest.findOne({
    $or:[
      {sender:myId,recipient:recipientId},
      {sender:recipientId,recipient:myId}
    ]
  })
  if (existingRequest) {
     return res.status(400).json({message:"You already send friend request"})
  }
  const friendrequest=await FriendRequest.create({
    sender:myId,
    recipient:recipientId
  })
  res.status(201).json(friendrequest)
})

export const acceptRequest=TryCatch(async(req,res)=>{
  const {id}=req.params;
  
  const friendReq=await FriendRequest.findById(id);
  
  if (!friendReq) {
    return res.status(404).json({message:"friend request not found"});
  }
  
   if (friendReq.recipient.toString() === req.user._id) {
      return res.status(403).json({message:"you are not authorize to accept request"});
      
    }
    friendReq.status="accepted";
    await friendReq.save();
    //$addToSet is use to add element to array if it do not already exist
    
    await User.findByIdAndUpdate(friendReq.sender,{
      $addToSet:{friend:friendReq.recipient}
    })
    await User.findByIdAndUpdate(friendReq.recipient,{
      $addToSet:{friend:friendReq.sender}
    })
    res.status(200).json({message:"Friend request accept"})
}) 

export const getRequest=TryCatch(async(req,res)=>{
  const incomeReq=await FriendRequest.find({
    recipient:req.user._id,
    status:"pending"
  }).populate("sender","name profilePic nativeLanguage ")
  
  const acceptReq=await FriendRequest.find({
    sender:req.user._id,
    status:"accepted"
}).populate("recipient","name profilePic nativeLanguage ")
console.log(acceptReq)

res.status(200).json({incomeReq,acceptReq})
})

export const getOutgongReq=TryCatch(async(req,res)=>{
  const outgoing=await FriendRequest.find({
    sender:req.user._id,
    status:"pending"
  }).populate("recipient","name profilePic nativeLanguage ")
  res.status(200).json({outgoing})
})