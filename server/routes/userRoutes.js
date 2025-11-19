import express from "express";
import { getProfile, login, logout, register,getOtherUsers} from "../controllers/userControllers.js";
import { isAuthenticated } from "../middleware/authMiddleware.js";
const router=express.Router();



router.post("/login",login);
router.post("/register",register);
router.get("/get-profile",isAuthenticated,getProfile);
router.post("/logout",isAuthenticated,logout)
router.get("/getOtherUsers",isAuthenticated,getOtherUsers)
  

export default router  