import { errorHandler } from "../utils/errorHandelarUtility.js"
import { asyncHandler } from "../utils/asyncHandelarUtility.js"
import jwt from "jsonwebtoken"

export const isAuthenticated = asyncHandler(async (req, res, next) => {
   const token = req.cookies.token;
    
   if(!token){
    return next(new errorHandler("INVALID TOKEN",400));
   }
   const tokenData =jwt.verify(token,process.env.JWT_SECRET);
   req.user=tokenData;
   next()
})