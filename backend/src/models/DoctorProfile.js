import mongoose from 'mongoose';
const schema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true,unique:true},specialization:{type:String,required:true},bio:String,fee:{type:Number,default:500},availability:[{day:{type:String},start:{type:String},end:{type:String}}],approved:{type:Boolean,default:true}},{timestamps:true});
export default mongoose.model('DoctorProfile',schema);
