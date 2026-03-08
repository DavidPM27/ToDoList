const Task = require('../models/task');

// Get all tasks
async function getTasks(_, res){
    try {
        const tasks = await Task.find();
        if(!tasks){
            return res.status(404).json({message: 'Tasks not found'});
        }
        res.status(200).json({tasks});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: 'Error obtaining tasks'});
    }
}

// Get a single task
async function getTask(req, res){
    try {
        const taskId = req.task._id;
        const task = await Task.findById(taskId);
        if(!task){
            return res.status(404).json({message: 'Task not found'});
        }

        res.status(200).json({task});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: 'Error obtaining task'});
    }
}

// Create a new task
async function postTask(req, res){
    try {
        const task = new Task(req.body);
        await task.save();
        res.status(201).json({task});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: 'Error creating task'});
    }
}

// Update a task
async function updateTask(req, res){
    try {
        const taskId = req.params.id;
        const task = await Task.findByIdAndUpdate(taskId, req.body, {new: true});
        if(!task) {
            return res.status(404).json({message: 'Task not found'});
        }
        res.status(200).json({task});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: 'Error updating task'});
    }
}

// Delete a task
async function deleteTask(req, res){
    try {
        // Obtain id knowing that the method is a delete petition with only the id
       const taskId = req.params.id;
        const task = await Task.findByIdAndDelete(taskId);
        if(!task) {
            return res.status(404).json({message: 'Task not found'});
        }
        res.status(200).json({task});
    } catch (error) {
        console.log(error);
        res.status(500).json({message: 'Error deleting task'});
    }
}

module.exports = {getTasks, getTask, postTask, updateTask, deleteTask};