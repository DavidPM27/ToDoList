import './Task.css';

export default function Task({task, setTasks, onClick}){

    const deleteTask = async (e) => {
        // Evitamos que el click del botón "Delete" dispare también el onClick de la tarea
        e.stopPropagation();

        try {
            const response = await fetch(`http://localhost:3000/tasks/${task._id}`,{
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            const res = await response.json();

            if(response.ok){
                setTasks(prev => prev.filter(t => t._id !== task._id))
            }else{
                alert(res.message);
            }
        } catch (error) {
            console.log('Error deleting task', error)
            alert("Error deleting task");
        }
    }

    return(
        <div className="task" onClick={onClick} style={{ cursor: 'pointer' }}>
            <h4 className="task-name">{task.name}</h4>
            <p className="task-text">{task.text}</p>
            <p className={`task-status ${task.status}`}>{task.status}</p>
            <button onClick={deleteTask} className="delete-task">Delete</button>
        </div>
    )
}