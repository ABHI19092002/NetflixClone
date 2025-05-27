const mongoose = require('mongoose');

const   MovieSchema = new mongoose.Schema({
    movieName: {type: String},
    desc: {type:String},
    imgMovie: {type:String},
    imgCard: {type:String},
    imgTitle: {type:String},
    vedio: {type: String},
    ageLimit: {type:Number},
    match: {type: Number},
    yearOfRelease: {type: String},
    genre: {type:Array},
    isSeries: {type: Boolean, default: false}
},
{ timestamps: true }
);

module.exports = mongoose.model("Movie", MovieSchema);