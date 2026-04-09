import User from '../models/User.js'
import bcrypt from 'bcrypt'
import sendEmail from '../services/emailSet.js';
import jwt from 'jsonwebtoken'

const SECRETKEY = process.env.SECRETKEY;



export const registerUser = async (req,res) => {
    try{
        const {name,email,phone,password} = req.body;

        //validation
        const userexist = await User.findOne({email})
        if(userexist){
            return res.status(400).json({
                sucess:false,
                message:"User already exists"
            })

        }
        const hashedPassword = await bcrypt.hash(password,10)

        const userData = await User.create({
           name,
            email,
            phone,
            password:hashedPassword
        })
        await sendEmail(email,'welcome to SocialConnect',
        `<div>Welcome to SocialConnect ${name}</div>`)

        
        res.status(201).json({
            success:true,
            message:"Data added sucessfully",   
            data:userData 
        })
 }
    catch(error){
        console.log(error);
        res.status(400).json({  
            success:false,
            message:"Failed to add User!"
        })
    }
}

// LOGIN
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // check user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "User not found"
      });
    }

    // check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid password"
      });
    }

    const token = await jwt.sign({id:user._id, name:user.name},SECRETKEY,{expiresIn:'7d'});

    //response.cookie(name value, {options})
    res.cookie("mycookie",token, {
      httpOnly: true,
      secure:false,
      sameSite:'lax',
      maxAge:7*24*60*60*1000
    })
   
    res.status(200).json({
      success: true,
      message: "Login successful",
     token: token
    });

 
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: "Login failed"
    });
  }
};