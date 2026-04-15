import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// REGISTER
router.post("/register", async (req,res)=>{
  const {name,email,password} = req.body;

  try {
    const exist = await User.findOne({email});
    if(exist) return res.status(409).json({message:"User already exists"});

    const hash = await bcrypt.hash(password,10);
    const user = new User({name,email,password:hash});
    await user.save();

    res.status(201).json({message:"Registered successfully"});
  } catch (err) {
    console.error(err);
    res.status(500).json({message:"Server error"});
  }
});

// LOGIN
router.post("/login", async (req,res)=>{
  const {email,password} = req.body;

  try {
    const user = await User.findOne({email});
    if(!user) return res.status(404).json({message:"User not found"});

    const match = await bcrypt.compare(password,user.password);
    if(!match) return res.status(401).json({message:"Wrong password"});

    res.status(200).json({message:"Login success"});
  } catch (err) {
    console.error(err);
    res.status(500).json({message:"Server error"});
  }
});

export default router;