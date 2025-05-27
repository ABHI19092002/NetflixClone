const express = require('express');
const router = express.Router();
const User = require("../Models/User");
const CryptoJS = require('crypto-js');
const verify = require('../verifyToken');

//Add liked content to likes array of users
router.put("/like", async(req,res) => {
    try{
        const userLiked = await User.findByIdAndUpdate(req.body.userId, {
        $push: {likes: req.body.movieId}
        }, {new: true});
        res.status(200).json(userLiked);
    }catch(err){
        res.status(500).json(err);
    }  
});

//Remove liked content from likes array of users
router.put("/unlike", async(req,res) => {
    try{
        const userLiked = await User.findByIdAndUpdate(req.body.userId, {
        $pull: {likes: req.body.movieId}
        }, {new: true});
        res.status(200).json(userLiked);
    }catch(err){
        res.status(500).json(err);
    }  
});

//GET USER STATS
router.get("/stats", async (req, res) => {
    try {
      const data = await User.aggregate([
        {
          $project: {
            month: { $month: "$createdAt" },
          },
        },
        {
          $group: {
            _id: "$month",
            total: { $sum: 1 },
          },
        },
      ]);
      res.status(200).json(data)
    } catch (err) {
      res.status(500).json(err);
    }
  });

//UPDATE USER
router.put("/:id", verify, async (req,res) => {
    if(req.user.id === req.params.id || req.user.isAdmin){
        if(req.body.password){
            req.body.password = CryptoJS.AES.encrypt(req.body.password, process.env.SECRET_KEY).toString();
        }

        try{
            const updateUser = await User.findByIdAndUpdate(req.params.id, {$set: req.body}, {new: true});
            res.status(200).json(updateUser);
        }catch(err){
            res.status(500).json(err);
        }
    }else{
        res.status(403).json("Can update only your account.");
    }
});

//DELETE USER
router.delete("/:id", verify, async (req,res) => {
    if(req.user.id === req.params.id || req.user.isAdmin){
        try{
            const deleteUser = await User.findByIdAndDelete(req.params.id);
            res.status(200).json("User has been deleted.");
        }catch(err){
            res.status(500).json(err);
        }
    }else{
        res.status(403).json("Can delete only your account.");
    }
});

//GET AN USER
router.get("/:id", async (req,res) => {
    try{
        const getUser = await User.findById(req.params.id);
        const {password, ...info} = getUser.toJSON();
        res.status(200).json(info);
    }catch(err){
        res.status(500).json(err);
    }
});

//GET ALL USERS
router.get("/", verify, async (req,res) => {
    const query = req.query.new;
    if(req.user.isAdmin){
        try{
            const users = query ?  await User.find().sort({_id: -1}).limit(2) : await User.find();
            res.status(200).json(users);
            
        }catch(err){
            res.status(403).json(err);
        }
    }else{
        res.status(403).json("Not allowed to view all users.");
    }
});

module.exports = router;