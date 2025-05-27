const express = require('express');
const router = express.Router();
const Movie = require("../Models/Movie");
const verify = require('../verifyToken');

//GET Random Movie or Series for featured section
router.get("/random", verify, async (req,res) => {
    const type = req.query.type;
    let movie;
    try{
        if(type === "series"){
            movie = await Movie.aggregate([
                {
                    $match: {isSeries: true}
                },
                {
                    $sample : {size: 1}
                },
            ]);
        }else{
            movie = await Movie.aggregate([
                {
                    $match: {isSeries: false}
                },
                {
                    $sample: {size: 1}
                }
            ]);
        }
        res.status(200).json(movie);
    }catch(err){
        res.status(403).json("Unauthorized access.");
    }    
});

router.post("/", verify, async (req,res) => {
    if(req.user.isAdmin){
        const newMovie = new Movie(req.body);

        try{
            const savedMovie = await newMovie.save();
            res.status(200).json(savedMovie);
        }catch(err){
            res.status(500).json(err);
        }
    }
    else{
        res.status(403).json("Unauthorized access.");
    }  
});

//UPDATE 
router.put("/:id", verify, async (req,res) => {
    if(req.user.isAdmin){
        try{
            const updatedMovie = await Movie.findByIdAndUpdate(req.params.id,{
                $set: req.body    
            },{new: true});
            res.status(200).json(updatedMovie);

        }catch(err){
            res.status(500).json(err);
        }
        
    }else{
        res.status(403).json("Unauthorized access.");
    }
})

//DELETE
router.delete("/:id", verify, async (req,res) => {
    if(req.user.isAdmin){
        try{
            const deletedMovie = await Movie.findByIdAndDelete(req.params.id);
            res.status(200).json("Movie has been deleted.");
        }catch(err){
            res.status(500).json(err);
        }
    }else{
        res.status(403).json("Unauthorized access.");
    }
});

//GET
router.get("/:id", verify, async (req,res) => {
    try{
        const getMovie = await Movie.findById(req.params.id);
        res.status(200).json(getMovie);
    }catch(err){
        res.status(403).json("Unauthorized access.");
    }
});

//GET ALL MOVIES
router.get("/", verify, async (req,res) => {
    if(req.user.isAdmin){
        try{
            const allMovies = await Movie.find();
            res.status(200).json(allMovies.reverse());
        }catch(err){
            res.status(500).json(err);
        }
    }else{
        res.status(403).json("Unauthorized access.");
    }     
});

module.exports = router;