import express from "express"
import { login, logout, onBoard, register } from "../controller/autho.controller.js"
import { isAuth } from "../middleware/isAuth.js"
const router=express.Router()
router.post("/signup",register)
router.post("/login",login)
router.post("/logout",logout)
router.post("/onboard",isAuth,onBoard)
router.get("/me",isAuth,(req,res)=>{
    res.status(200).json({user:req.user})
})
export default router