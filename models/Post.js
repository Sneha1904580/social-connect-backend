import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    caption: { type: String, required: true },
    media: [
      {
        mediaType: String,
        mediaUrl: String,
        publicid: String,
      },
    
    ],
    likes: [
      { likedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" } },
    ],
    likesCount: { type: Number, default: 0 },
    commentsCount: { type: Number, default: 0 },
    location: { type: String },
  },
  { timestamps: true }
);

const Post = mongoose.model("Post", postSchema);
export default Post;