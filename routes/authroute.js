import express from 'express';
const route=express.Router();
import {registerUser,login} from '../controllers/authcontroller.js'


route.post('/register', registerUser);
route.post("/login",login)

export default route;