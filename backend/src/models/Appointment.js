import mongoose from 'mongoose';
const schema=new mongoose.Schema({patient:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},doctor:{type:mongoose.Schema.Types.ObjectId,ref:'DoctorProfile',required:true},date:{type:String,required:true},time:{type:String,required:true},reason:String,status:{type:String,enum:['booked','completed','cancelled'],default:'booked'}},{timestamps:true});
schema.index({doctor:1,date:1,time:1},{unique:true,partialFilterExpression:{status:'booked'}});
export default mongoose.model('Appointment',schema);
