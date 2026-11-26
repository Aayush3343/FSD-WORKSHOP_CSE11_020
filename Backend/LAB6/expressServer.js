import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./db.js";
dotenv.config();
connectDB();

const app =express();
app.use(express.json());
const port=3000
const userData=[
    {
        id: 1,
        name: "Aastik Rai",
        phone: "7827536087",
        email: "aastik@gmail.com"
    },
    {
        id: 2,
        name: "Abhay singh",
        phone: "7845336087",
        email: "Abhay@gmail.com"
    },
    {
        id: 3,
        name: "Aayush sharma",
        phone: "2937536087",
        email: "Aayush@gmail.com"
    },
    {
        id: 4,
        name: "Aayush sharma 2",
        phone: "7829326087",
        email: "Aayush@gmail.com"
    }
];
app.get("/",(req,res)=>{
    res.status(200).json({
        message:"welcome to user ",
    });
});
app.get("/user",(req,res)=>{
    try {
        res.status(200).json({
        message:"data recieved",userData
        });
    }catch(err){
        console.log("error",err.message)
    }

});


app.post("/create",(req,res)=>{
    try{
        const{name,email}=req.body;
        const newUser={
            id:userData.length+1,
            name,
            email,
        };
        userData.push(newUser);
        res.status(201).json({
        message:"user created successfully",newUser
        });

    }catch(err){
        console.log("error",err.message);
    }
});
// app.get("/registered",(req,res)=>{
//     res.status(200).json({
//         message:"welcome to express server ",
//     });
// });
app.put("/edit/:id", (req,res) => {
    try {
        const id = req.params.id;
        const {name, email} = req.body;
        const index = userData.findIndex((u) => u.id == id);
        if(user == -1) {
            return res.status(400).json({message: "user not found"})
        }
        userData[index] = {
            id,
            name,
            email,
        };
        return res.status(200).json({message: "user updated successfull"})
    }catch (err){
        console.error("error:",err.message);
    }
});
app.get("/user/:id", (req, res) => {
try{
    const id = req.params.id;
    const user = userData.find((u) => u.id ==id);
    if(!user){
        return res.status(400).json({message: "user not found"});
    }
    res.status(200).json({message: "data recived", user});
} catch(err){
    console.error("Error", err.message);
}
});

// 
//app.get("/edit/:id",(req,res)=>{
//     res.status(200).json({
//         message:"welcome to express server ",
//     });
// });
const startServer = async () => {
    try {
        await connectDB();

        app.listen(port, () => {
            console.log(`Server is running on port ${port}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error.message);
    }
};

startServer();