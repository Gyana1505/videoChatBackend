import express from "express";
import { acceptRequest, getOutgongReq, getRecommendeduser, getRequest, myFriend, sendRequest } from "../controller/user.controller.js";
import { isAuth } from "../middleware/isAuth.js";

const route=express.Router();

route.get("/", isAuth,getRecommendeduser);
route.get("/friend",isAuth,myFriend);
route.post("/friend-request/:id",isAuth,sendRequest)
route.put("/friend-request/:id/accept",isAuth,acceptRequest)
route.get("/friend-request",isAuth,getRequest)
route.get("/outgoing-req",isAuth,getOutgongReq)
export default route;