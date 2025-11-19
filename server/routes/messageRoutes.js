import express from "express";
import { isAuthenticated } from "../middleware/authMiddleware.js";
import { getMessages, sendMessage } from "../controllers/messageController.js";
const router=express.Router();



router.post("/send/:receiverID",isAuthenticated,sendMessage);
router.get("/getmessage/:otherParticipantId",isAuthenticated,getMessages);

  

export default router 