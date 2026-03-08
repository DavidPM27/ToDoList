const { getTasks, getTask, postTask, updateTask, deleteTask } = require('../controller/task');

const taskRouter = require('express').Router();

taskRouter.get('/', getTasks);
taskRouter.get('/:id', getTask);
taskRouter.post('/', postTask);
taskRouter.put('/:id', updateTask);
taskRouter.delete('/:id', deleteTask);

module.exports = taskRouter