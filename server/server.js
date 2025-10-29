const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
require("dotenv").config();
const path = require("path");

const app=express();
app.use(cors());
app.use(express.json());

//default route
app.get("/",(req,res)=>{
    res.send("Mental Wellness API is running...");
});

//connect to mongoose
mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch((err)=>console.error("Mongo error:",err));

//import routes
const authRoutes=require("./routes/auth");
app.use("/api/auth",authRoutes);

const userRoutes=require("./routes/userRoutes");
app.use("/api/users",userRoutes);

const moodRoutes = require("./routes/moodRoutes");
app.use("/api/moods", moodRoutes);

const meditationRoutes=require("./routes/meditationRoutes");
app.use("/api/meditations",meditationRoutes);

const journalRoutes=require("./routes/journalRoutes");
app.use("/api/journal",journalRoutes);

const chatRoutes=require("./routes/chatRoutes");
app.use("/api/chat",chatRoutes);

const plannerRoutes = require("./routes/plannerRoutes");
app.use("/api/planner", plannerRoutes);



// ✅ Serve audio files statically
app.use("/audio", express.static(path.join(__dirname, "public/audio")));
//start server
const PORT=process.env.PORT || 5000
app.listen(PORT,()=>console.log(`Server running on port ${PORT}`));