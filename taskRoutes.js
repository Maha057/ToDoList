const express = require("express");
const router = express.Router();
const Task = require("./taskModel");
router.get("/", async (req,res)=>{
    const tasks = await Task.find();
    res.json(tasks);
});
router.post("/", async (req,res)=>{
    const task = new Task({
        text:req.body.text,
        completed:false
    });
    await task.save();
    res.json(task);
});

router.delete("/:id", async (req,res)=>{
    await Task.findByIdAndDelete(req.params.id);
    res.json({message:"deleted"});
});

module.exports = router;