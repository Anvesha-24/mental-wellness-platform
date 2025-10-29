const mongoose=require("mongoose");

const moodSchema=new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
        },
        level:{
            type:Number,
            required:true,
            min:1,
            max:10,
        },
        text:{
            type:String,
            default:"",
        },
        date:{
            type:Date,
            default:Date.now,
        },
    },
    {timestamps:true}
);

module.exports=mongoose.model("Mood",moodSchema);
