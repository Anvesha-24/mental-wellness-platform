const express=require("express");
const bcrypt=require("bcryptjs");
const jwt=require("jsonwebtoken");
const User=require("../models/User");

const router=express.Router();

//register
router.post("/register",async(req,res)=>{
    try{
        const{name,email,password}=req.body;

        //check if user already exists
        const existingUser=await User.findOne({email});
        if(existingUser)
            return res.status(400).json({msg:"User already exists!"});

        //hash password
        const hashPassword=await bcrypt.hash(password,10);

        //create User
        const user=new User({name,email,password:hashPassword});
        await user.save();

        res.json({msg:"User registered successfully"});
    }
    catch(err){
 res.status(500).json({error:err.message});
    }
});


//login

router.post("/login",async(req,res)=>{
    try{
        const{email,password}=req.body;

        //find user
        const user=await User.findOne({email});
        if(!user)
            return res.status(400).json({msg:"Invalid credentials"});


        //compare password
        const isMatch=await bcrypt.compare(password,user.password);
        if(!isMatch)
            return res.status(400).json({msg:"Invalid credentials"});

        //generate token
       const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1h"});

       res.json({token,user:{id:user._id,name:user.name,email:user.email}});

    }
    catch(err){
res.status(500).json({error:err.message});
    }
});

module.exports=router;