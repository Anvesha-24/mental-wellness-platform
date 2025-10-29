const express=require("express");
const router=express.Router();
const auth=require("../middleware/auth");
const User=require("../models/User");

//GET logged in user's profile
router.get("/me",auth,async(req,res)=>{
    try{
        const user=await User.findById(req.user._id).select("-password");
        res.json(user);
    }
    catch(err){
        res.status(500).json({msg:"server error"});
    }
});

module.exports=router;