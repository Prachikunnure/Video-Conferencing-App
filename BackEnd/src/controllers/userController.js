import httpStatus from "http-status";
import {User} from "../models/userModel.js";
import bcrypt,{hash} from "bcrypt";
import crypto from "crypto";

const login=async(req,res)=>
{
 const {userName,password}=req.body;
 if(!userName||!password){
      return res.status(400).json({message:"Please Provide"});
    }
 try{
    const user=await User.findOne({userName});
    if(!user){
      res.status(httpStatus.NOT_FOUND).json({message:"user not found"});
    }
    if(bcrypt.compare(password,user.password)){   //if its true then
      let token=crypto.randomBytes(20).toString("hex");

      user.token=token;
      await user.save();
      return res.status(httpStatus.OK).json({token:token});
    }else{
      return res.status(httpStatus.UNAUTHORIZED).json({message:"Invalid"});
    }
    
 }
 catch(e){
         return res.status(500).json({message:"Authentication failed",e});
 }
}

const register=async(req,res)=>{
  const {userName,name,password}=req.body;
  try{
    const existingUser=await User.findOne({userName});
    if(existingUser){
        return res.status(httpStatus.FOUND).json({message:"User already exists"});
    }
    const hashedPassword=await bcrypt.hash(password,10);
    const newUser=new User({
      name:name,
      userName:userName,
      password:hashedPassword
   });

     await newUser.save();
     res.status(httpStatus.CREATED).json({message:"User registered"});
  }
 
  
  catch(e){
    res.json({message:`Something went wrong ${e}`})
  }
    }


    export {login,register};

    // This code of register  checks whether  user exists or not if exists then message like user exiest otherwise will register user.

    // This code of login checks  if user has not provided and user does not exists.if exsists then create token and save in respective user.