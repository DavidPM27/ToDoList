import './App.css';
import { useState, useEffect } from 'react';
import Task from './components/Task/Task';
import TaskForm from './components/TaskForm/TaskForm';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editTask, setEditTask] = useState(null);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true)
        const response = await fetch(`http://localhost:3000/tasks`);
        const res = await response.json();
        setTasks(res?.tasks || []);
        setLoading(false);
      } catch (error) {
        console.log('Error al obtener las tareas:', error)
      }
    }
    
      fetchTasks()
  }, [])

  return (
    <>
      {showForm ? (
        <TaskForm setShowForm={setShowForm} setTasks={setTasks} editTask={editTask}/>
      ) : (
        <>
          {loading ? <p>Cargando...</p> : 
          ( tasks.length === 0 ? <h3>Crea una tarea para empezar</h3> : (tasks?.map((task, i) => 
            <Task key={i} task={task} setTasks={setTasks} onClick={() => {setShowForm(true); setEditTask(task)}}/>
          )))}

          <button onClick={() => {setShowForm(true); setEditTask(null)}} className='create-button'>+</button>
        </>
      )}
    </>
  )
}

export default App


