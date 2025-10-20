import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cookieParser from "cookie-parser"
dotenv.config()
const app=express();
const port=process.env.PORT
app.get("/",(req,res)=>{
    res.send("hello")
})
app.use(express.json())
app.use(cors({
    origin:process.env.FRONTEND_URL || "http://localhost:5173",
    credentials:true}))
app.use(cookieParser())

import authRouter from "./routes/auth.route.js"
import userRouter from "./routes/user.route.js"
import chatRout from "./routes/chat.rout.js"
import { connectDb } from "./database/db.js";
app.use("/api/auth",authRouter)
app.use("/api/user",userRouter)
app.use("/api/chat",chatRout)

// app.listen(port,()=>{
//     console.log(`Server running at ${port}`)
//     connectDb()
// })

connectDb().then(() => {
  app.listen(port, () => {
    console.log(`✅ Server running on port ${port}`);
  });
}).catch(err => {
  console.error("❌ DB connection failed:", err);
});
