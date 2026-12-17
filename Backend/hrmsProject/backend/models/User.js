import mongoose from "mongoose";

const userSchema=new mongoose.Schema({
    email:{type:String,required:true,unique:true,lowercase:true,trim:true},
    password:{type:String,required:true,select:false},
    role:{type:String,enum:["admin","manager","employee"],default:"employee"},
    status:{type:String,enum:["Active","Inactive"],default:"Inactive"}
},{timestamps:true});

export default mongoose.model("User",userSchema);