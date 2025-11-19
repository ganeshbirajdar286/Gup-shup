import mongoose from "mongoose";

 export const connectDb =async()=>{
   const instance=await mongoose.connect(process.env.MONGODB_URL);
   console.log(`Mongodb connected :${instance.connection.host}`)
}