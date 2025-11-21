require('dotenv').config();
const express = require("express");
const router = express.Router();
const User = require("../Models/User");
const jwt = require("jsonwebtoken");

//CryptoJS used to encrypt & decrypt password
const CryptoJS = require('crypto-js');

//REGISTER AN USER
router.post("/register", async (req,res) => {
    try{
        const newUser = new User({
            username: req.body.username,
            email: req.body.email,
            password: CryptoJS.AES.encrypt(req.body.password, process.env.SECRET_KEY)
        });

        const user = await newUser.save();
        res.status(200).json(user);
    }
    catch(err){
        res.status(500).json(err);
    }
})

//LOGIN AN USER
router.post("/login", async (req,res) => {
    try{
        const user = await User.findOne({ email: req.body.email });

        if(!user){
            res.status(401).json("No User Found");
        } 

        const bytes = CryptoJS.AES.decrypt(user.password, process.env.SECRET_KEY);
        const decryptedPassword = bytes.toString(CryptoJS.enc.Utf8);

        //create access Token
        const accessToken = jwt.sign(
            {id: user._id, isAdmin: user.isAdmin},
            process.env.SECRET_KEY,
            {expiresIn: "3d"}
        );

        //hide password from unintended changes
        const {password, ...info} = user.toJSON();

        decryptedPassword === req.body.password ? res.status(200).json({...info, accessToken}) : res.json("WRONG PASSWORD");
    }
    catch(err){
        res.status(500).json(err);
    }
})

module.exports = router;