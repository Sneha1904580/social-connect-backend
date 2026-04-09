import Post from "../models/Post.js";
import Comment from "../models/Comments.js";


export const createPost = async (req, res) => {
  try {
    const { caption, location} = req.body;
    const {media} =req.files.map((file)=>({
        mediaType:file.mimetype.startsWith("image") ? "image" : "video",
        mediaUrl:`${req.protocol}://${req.get("host")}/uploads/${file.filename}`

      }));

 
    const userId = req.user.id;

    const newPost = await Post.create({
      userId,
      caption,
      location,
      media
    });

    res.status(201).json({
      success: true,
      message: "Post created",
      data: newPost
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Failed to create post",
      error:error.message
    });
  }
};


export const getAllPosts = async (req, res) => {
  try {
    const posts = await (await Post.find().populate("user", "name")).toSorted({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Posts retrieved successfully",
      data: posts
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Error retrieving posts"
    });
  }
};

export  const getuserPost =async(req,res)=>{
  try{
    const posts = await Post.find({userId:req.params.userId}).populate("userId","name").Sorted({createdAt:-1})

    res.status(200).json({
      success:true,
      message:"User posts retrieved successfully",  
      data:posts
    })  

  }catch(error){
    console.log(error);
    res.status(500).json({  
      success:false,
      message:"Error retrieving user posts"
    })
  }
}

