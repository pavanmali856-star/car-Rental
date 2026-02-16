import userservice from "../services/userservice.js";

const getallusers = async (req, res) => {
    try {
        const users = await userservice.getAllUsers();
        res.status(200).json(users);
    } catch (error) {
        console.log("error in get all users", error);
        res.status(500).json("internal server error");
    }
}

const getuserbyid = async (req, res) => {
    try {
        const id = req.params.id;   
        const user = await userservice.getUserbyid(id);
        if (user.length > 0) {
            res.status(200).json(user[0]);      
        } else {
            res.status(404).json("user not found");
        }   
    } catch (error) {
        console.log("error in get user by id", error);
        res.status(500).json("internal server error");
    }           
}

const updateuser = async (req, res) => {
    try {
        const id = req.params.id;
        const { uname, email, phoneno } = req.body;
        const result = await userservice.updateUser(id, { uname, email, phoneno });
        res.status(200).json("user updated");
    } catch (error) {
        console.log("error in update user", error);
        res.status(500).json("internal server error");
    }
}

const deleteuser = async (req, res) => {
    try {
        const id = req.params.id;
        const result = await userservice.deleteUser(id);
        res.status(200).json("user deleted");
    } catch (error) {
        console.log("error in delete user", error);
        res.status(500).json("internal server error");
    }
}

export { getallusers, getuserbyid, updateuser, deleteuser };



