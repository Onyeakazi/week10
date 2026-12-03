require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const userRoute = require("./routes/userRoute");

const app = express();

app.use(express.json());

app.use("/api/users", userRoute);

mongoose.connect(process.env.MONGO_URI)
    .then(()=> console.log("MongoDB connected successfully."))
    .catch((error) => console.error("Mongodb failed to connect.", error))

app.listen(process.env.PORT, ()=> {
    console.log("Server runnning on port " + process.env.PORT);
})