const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const taskRoutes = require("./taskRoutes");

const app = express();

app.use(cors());   // allow all origins
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
.then(()=>console.log("MongoDB connected"))
.catch(err=>console.log(err));

app.use("/tasks", taskRoutes);

app.listen(3000, ()=>{
    console.log("Server running on port 3000");
});