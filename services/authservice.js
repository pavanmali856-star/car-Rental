import pool from "../dbconfig/db.js";
import bcrypt from "bcryptjs";

const registerUser = async(user)=>{
    try{
        const{uname,email,password,phoneno}=user;
        const hashedPassword = await bcrypt.hash(password,10);
        let sql="insert into users(uname,email,password,phoneno) values(?,?,?,?)";
        const [result]=await pool.execute(sql,[uname,email,hashedPassword,phoneno]);
        return result;
    }catch(error){
         return error;
    }
}

const login=async(email,password)=>{
    try{
        let sql="select email,password from users where email = ?";
        let [result]=await pool.execute(sql,[email]);
        // return result;
        if(result.length>0){
            let ispasswordmatching=await bcrypt.compare(password,result[0].password);
            if(ispasswordmatching){
                return {status:200,message:"login successful"};

            }
            else{
                  return {status:400,message:"invalid password"};
            }
        }else{
                console.log("testing");
                return {status:404,message:"user not found"};  
        }

    }catch (error){
        return {status:500,message: error.message || error};
    }
}

export default { registerUser, login };