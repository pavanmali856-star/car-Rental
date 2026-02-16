import mysql from 'mysql2/promise';
import dotenv from 'dotenv';    


dotenv.config();    
const pool = mysql.createPool({
    host: process.env.host || '127.0.0.1',
    port: Number(process.env.dbport) ||3306,
    user: process.env.user || 'root',   
    password: process.env.password ||'mysql@123',
    database: process.env.dbname,
    waitForConnections: true,
    connectionLimit: 10,

});

   export default pool; 