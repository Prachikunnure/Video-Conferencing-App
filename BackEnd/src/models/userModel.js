import mongoose from "mongoose";
import { Schema } from "mongoose";
const userSchema=new Schema({
name:{type:String,required:true},
userName:{ type:String,required:true,unique:true},
password:{ type:String,required:true},
token:{type:String}   //there is no required bcz when user will register then it will be empty. and while login it will be created 
}
)

const User=mongoose.model("user",userSchema);
export{User};