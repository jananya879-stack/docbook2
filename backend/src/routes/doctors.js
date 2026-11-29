import {Router} from 'express'; import DoctorProfile from '../models/DoctorProfile.js'; import {auth,roles} from '../middleware/auth.js';
const router=Router();
router.get('/',async(req,res,next)=>{try{const q={approved:true};if(req.query.specialization)q.specialization={$regex:req.query.specialization,$options:'i'};const doctors=await DoctorProfile.find(q).populate('user','name email');res.json(doctors);}catch(e){next(e);}});
router.get('/:id',async(req,res,next)=>{try{const d=await DoctorProfile.findById(req.params.id).populate('user','name email');if(!d)return res.status(404).json({message:'Doctor not found'});res.json(d);}catch(e){next(e);}});
router.put('/profile/me',auth,roles('doctor'),async(req,res,next)=>{try{const d=await DoctorProfile.findOneAndUpdate({user:req.user._id},{$set:{specialization:req.body.specialization,bio:req.body.bio,fee:req.body.fee,availability:req.body.availability}},{new:true});res.json(d);}catch(e){next(e);}});
export default router;
