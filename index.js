import express from 'express'
import mongoConnection from './db.js'
import cors from 'cors'
import dotenv from 'dotenv'
import authRoutes from "./routes/authRoutes.js"
import postRoutes from "./routes/postRoutes.js"
import cookieParser from 'cookie-parser'



dotenv.config()

const app = express();
app.use(express.json()) 

app.use(cors({
    origin: ['http://localhost:5173','http://localhost:5174'],
    credentials:true
}));

mongoConnection();
app.use(cookieParser())
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/uploads", express.static("uploads"))



// middleware to parse JSON data
const PORT = process.env.PORT






app.listen(PORT,()=>{
    console.log("My new server running on port " + PORT)
})
