import express from 'express'; import cors from 'cors'; import dotenv from 'dotenv'; import mongoose from 'mongoose';
import authRoutes from './routes/auth.js'; import doctorRoutes from './routes/doctors.js'; import appointmentRoutes from './routes/appointments.js'; import adminRoutes from './routes/admin.js';
dotenv.config(); const app=express(); app.use(cors()); app.use(express.json());
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'DocBook API'}));
app.use('/api/auth',authRoutes); app.use('/api/doctors',doctorRoutes); app.use('/api/appointments',appointmentRoutes); app.use('/api/admin',adminRoutes);
app.use((err,req,res,next)=>{console.error(err);res.status(err.status||500).json({message:err.message||'Server error'});});
const port=process.env.PORT||5000; mongoose.connect(process.env.MONGO_URI||'mongodb://127.0.0.1:27017/docbook').then(()=>{console.log('MongoDB connected');app.listen(port,()=>console.log(`API running on ${port}`));}).catch(e=>{console.error('Mongo connection failed:',e.message);process.exit(1);});
