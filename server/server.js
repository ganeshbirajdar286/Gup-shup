import dotenv from "dotenv";
dotenv.config();
import express from "express";
import userRoutes from "./routes/userRoutes.js";
import { connectDb } from "./db/connectionDB1.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";
import cookieParser from "cookie-parser";
import messageRoutes from "./routes/messageRoutes.js"
import cors from "cors"



const app= express();
let port =process.env.PORT;
app.use(cors({
    origin: ["http://localhost:5173"],
    credentials: true, 
  }));
  
app.use(express.json());
app.use(express.urlencoded());
app.use(cookieParser());
app.use(errorMiddleware);
app.use("/api/v1/user",userRoutes)
app.use("/api/v1/message",messageRoutes)


app.listen(port,(req,res)=>{
    console.log("the server is working");
    connectDb();
     
}) ; 
        