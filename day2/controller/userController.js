const User = require("../models/User");

exports.register = async (req, res) => {
    try{
        const {name, email, password, age} = req.body;
        const userExist = await User.findOne({email});
        if(userExist){
            return res.status(400).json({success: false, message: "Email already in use."});
        }

        const user = await User.create({name, email, password, age});
        res.status(201).json({success: true, message: "User created successfully."});
    }catch(error){
        res.status(401).json({success: false, error: error.message});
    }
}

exports.login = async (req, res) => {
    try{
        const {email, password} = req.body;
        const userExist = await User.findOne({email});
        if(!userExist){
            return res.status(404).json({success: false, message: "User not found."});
        }

        res.status(201).json({success: true, message: "Login successfull."});
    }catch(error){
        res.status(401).json({success: false, error: error.message});
    }
}