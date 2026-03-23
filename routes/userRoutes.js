import express from "express"
import { registerUser } from "../controller/authController.js"

const router = express.Router()
// REGISTER
router.post("/register",registerUser)



export default router