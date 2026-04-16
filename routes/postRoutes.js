import express from "express";
import {createPost,getAllPosts,getSinglePost,getUserPosts,likePost,deletePost } from "../controller/postController.js";
import authUser from "../middleware/authUser.js"; 
import upload from "../middleware/upload.js";

const router = express.Router();

router.post("/create", authUser, upload.array("media"), createPost);
router.get("/all", getAllPosts);
router.get("/user/me", authUser, getUserPosts);
router.put("/like/:postId", authUser, likePost);
router.get("/:postId", getSinglePost); 
router.delete("/delete/:delId", authUser, deletePost);

export default router; 