import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mysql from 'mysql2';
import Authroute from './routes/authroute.js';
import userroute from './routes/userroute.js';
import pool from './dbconfig/db.js'
 dotenv.config();
 const port = Number(process.env.port) || 4000;
 const app = express();

 app.use(cors());
 app.use(express.json());

 const testdbconnect=async()=>{
   try{
      const connnection=await pool.getConnection();
      console.log("connected to database");
      connnection.release();
   }  catch (error) {
      console.log("error connecting to database",error);
   }
 }
 testdbconnect()
 app.get('/',(req,res)=>{
    res.status(200).json("Wow greate..! server is running");
 });

//routes
app.use('/api/auth',Authroute);
app.use('/api/user',userroute);
 app.listen(port,()=>{
    console.log("server started at http://localhost:"+port);

 });
 