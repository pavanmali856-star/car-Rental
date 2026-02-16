import pool from "../dbconfig/db.js";

const getAllUsers = async () => {
    try {
        let sql = "select * from users";
        const [rows] = await pool.query(sql);
        return rows;
    } catch (error) {
        return error;
    }
}

const getUserbyid = async (id) => {
    try {
        let sql = "select * from users where id=?";
        const [rows] = await pool.query(sql, [id]);
        return rows;
    } catch (error) {
        return error;
    }
}

const getUserbyemail = async (email) => {
    try {
        let sql = "select * from users where email=?";
        const [rows] = await pool.query(sql, [email]);
        return rows;
    } catch (error) {
        return error;
    }
}

const updateUser = async (id, userData) => {
    try {
        const { uname, email, phoneno } = userData;
        let sql = "update users set uname=?, email=?, phoneno=? where id=?";
        const [result] = await pool.execute(sql, [uname, email, phoneno, id]);
        return result;
    } catch (error) {
        return error;
    }
}

const deleteUser = async (id) => {
    try {
        let sql = "delete from users where id=?";
        const [result] = await pool.execute(sql, [id]);
        return result;
    } catch (error) {
        return error;
    }
}

export default { getAllUsers, getUserbyid, getUserbyemail, updateUser, deleteUser };




