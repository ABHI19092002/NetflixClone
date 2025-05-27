const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const authRoute = require('./Routes/auth');
const userRoute = require('./Routes/users');
const movieRoute = require('./Routes/movies');
const listRoute = require("./Routes/lists");

const app = express();
dotenv.config();

mongoose.set("strictQuery", false);
mongoose.connect(process.env.MONGO_URL, {useNewUrlParser: true, useUnifiedTopology: true });

//MIDDLEWARES
app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(express.static("public"));

//API
app.use("/api/lists", listRoute);
app.use("/api/auth", authRoute);
app.use("/api/users", userRoute);
app.use("/api/movies", movieRoute);


app.get("/", (req,res) => {
    res.send("Hello");
})

app.listen(5000, () => {
    console.log("Server running on port 5000.");
});

