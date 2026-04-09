import mongoose from "mongoose";

const commentSchema= new mongoose.Schema({
    postId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"post",
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
    },
    commentText:{
        type:String,
    }
},
    {timestamps:true}
)

const Comment = mongoose.model("comment",commentSchema);
export default Comment;