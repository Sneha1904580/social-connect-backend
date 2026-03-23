import express from 'express'
import mongoConnection from './db.js'
import cors from 'cors'
import dotenv from 'dotenv'
import userRoutes from "./routes/userRoutes.js"

dotenv.config()

const app = express()
app.use(express.json()) 
mongoConnection();
app.use(cors())



// middleware to parse JSON data
const PORT = process.env.PORT


// test api(optional)
app.get("/test",(req,res)=>{
    res.send("Hello World")
})

app.use("/api", userRoutes)

app.listen(PORT,()=>{
    console.log("My new server running on port " + PORT)
})
