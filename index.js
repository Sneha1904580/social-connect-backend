import express from 'express';
import mongoConnection from './db.js';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
import cookieParser from 'cookie-parser';

dotenv.config();

const app = express();
app.use(express.json());

app.use(cors({
  origin: ['https://social-connect-frontend-4mxu.vercel.app/','http://localhost:5173','http://localhost:5174'],
  credentials: true
}));

app.use(cookieParser());
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/uploads", express.static("uploads"));

// Connect to MongoDB
mongoConnection();
app.get("/test", (req, res) => {
  res.send("hello world");
  console.log("test route hit");
});


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(" Server running on port " + PORT));
