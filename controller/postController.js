import Post from "../models/Post.js";
import cloudinary from "../services/cloudinary.js";
import fs from "fs/promises";

export const createPost = async (req, res) => {
  try {
   const { caption, location } = req.body;
if (!caption && (!req.files || req.files.length === 0))
  return res.status(400).json({ success: false, message: "Caption or media is required" });

    const media = [];
    if (req.files?.length > 0) {
      for (const file of req.files) {
        const result = await cloudinary.uploader.upload(file.path, { folder: "socialConnect-posts" });
        media.push({
          mediaType: file.mimetype.startsWith("image") ? "image" : "video",
          mediaUrl: result.secure_url,
          publicid: result.public_id,
        });
        await fs.unlink(file.path);
      }
    }

    const newPost = await Post.create({
      caption,
      location,
      media,
      user: req.user.id,
    });

    res.status(201).json({ success: true, message: "Post created successfully", data: newPost });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error creating post", error: error.message });
  }
};


// export const getAllPosts = async (req, res) => {
//   try {
//     const posts = await Post.find().populate("user", "name profilePicture").sort({ createdAt: -1 });
//     res.status(200).json({ success: true, data: posts });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, message: "Error fetching posts", error: error.message });
//   }
// };

export const getAllPosts = async (req, res) => {
  try {
    const page = Math.max(Number(req.query.page)||1,1);//first 1 is default value, second 1 is the minimum value for page number
    const limit =Math.min( Number(req.query.limit) || 5,20);
    const skip = (page - 1) * limit;

    const posts = await Post.find()
      .populate("user", "name profilePicture")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
   
    const totalPosts = await Post.countDocuments();
    const totalPages = Math.ceil(totalPosts / limit);

    res.status(200).json({
      success: true,
      data: posts,
      paginatedData: {
        currentPage: page,
        totalPages: totalPages,
        totalPosts: totalPosts,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching posts",
      error: error.message,
    });
  }
};




export const getSinglePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.postId).populate("user", "name profilePicture");
    if (!post) return res.status(404).json({ success: false, message: "Post not found" });
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching post", error: error.message });
  }
};


export const getUserPosts = async (req, res) => {
  try {
    const posts = await Post.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: posts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error fetching user posts", error: error.message });
  }
};

export const likePost = async (req, res) => {
  try {
    if (!req.user?.id)
      return res.status(401).json({ success: false, message: "Unauthorized" });

    const post = await Post.findById(req.params.postId);
    if (!post) return res.status(404).json({ success: false, message: "Post not found" });

    
    const alreadyLiked = post.likes.some(like => like.likedBy.toString() === req.user.id);

    if (alreadyLiked) {
      
      post.likes = post.likes.filter(like => like.likedBy.toString() !== req.user.id);
    } else {
      
      post.likes.push({ likedBy: req.user.id });
    }

    post.likesCount = post.likes.length;

    await post.save();
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Error liking post", error: error.message });
  }
};

export const deletePost = async(req,res)=>{
  try{
    const postId = req.params.delId;
    const userId = req.user.id;
    const myPost = await Post.findById(postId);
    if(!myPost){
      return res.status(404).json({success:false, message:"Post not found"})
    }
    if(myPost.user.toString() !== userId){
      return res.status(403).json({success:false, message:"Unauthorized"})
    }


    //delete image ffrom claudinary
    for (const  media of myPost.media) {
      await cloudinary.uploader.destroy(media.publicid);
    }
    await Post.findByIdAndDelete(postId);
    res.status(200).json({success:true,
       message:"Post deleted successfully"})
  } catch(error){
    console.error(error);
    res.status(500).json({success:false,
       message:"Error deleting post",
       error: error.message});
  }
  
}