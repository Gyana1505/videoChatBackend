import express from "express";
import { isAuth } from "../middleware/isAuth.js";
import { getStrimeToken } from "../controller/chat.controller.js";
const route=express.Router();
route.get("/token",isAuth,getStrimeToken)
export default route;