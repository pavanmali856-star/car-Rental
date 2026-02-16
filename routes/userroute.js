import express from 'express';
import {getallusers,getuserbyid,updateuser,deleteuser} from '../controllers/usercontroller.js';
const router=express.Router();  

router.get('/',getallusers);
router.get('/:id',getuserbyid);
router.put('/:id',updateuser);
router.delete('/:id',deleteuser);        

export default router;
