import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
dotenv.config();

const app=express();
app.use(express.json()); //to read json data from request body
const port=process.env.PORT || 3000;

app.get("/",(req,res)=>{
    try{
        res.status(200).json({
            message:"welcome to HRMS"
        });
    }catch(err){
        console.log("error",err.message);
        res.status(500).json({message:"Internal server error"});
    }
});

connectDB().then(()=>{
    app.listen(port,()=>{
        console.log(`server is running on http://localhost:${port}`);
    });
});