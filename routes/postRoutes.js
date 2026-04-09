import express from "express";
import { createPost, getAllPosts ,getuserPost} from "../controller/postController.js";
import authUser from "../middleware/authUser.js";
import upload from "../middleware/upload.js";

const router = express.Router();


router.post("/create",authUser,upload.array("media") ,createPost);


router.get("/allPosts", getAllPosts);
router.get("/user/:userId",authUser,getuserPost)

export default router;