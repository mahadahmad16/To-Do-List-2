import React, { useState } from "react";

export default function ToDoList(){

    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTasks] = useState("");

    function inputChange(event) {
        setNewTasks(event.target.value)
    }

    function AddTask() {
        if (newTask.trim() !== "") {
            setTasks(t => [...t, newTask])
            setNewTasks("")   
        } else{
            window.alert(`Enter a text`)
        }
    }

    function deleteTask(index) {
        const updateTasks = tasks.filter((_, i) => i !== index);
        setTasks(updateTasks)
    }

    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]]
            setTasks(updatedTasks)
        }
    }

    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]]
            setTasks(updatedTasks)
        }
    }
    

    return(
        <>
            <div className="to-do-list">
                <h1>To-Do-List</h1>
                <div>
                    <input type="text" placeholder="Enter a new task" value={newTask} onChange={inputChange}/>
                    <button className="add-btn" onClick={AddTask}>Add Task</button>
                </div>
                <ol>
                    {tasks.map((task, i) => 
                    <li key={i}>
                        <span className="text">{task}</span>
                        <button className="deleteBtn" onClick={() => deleteTask(i)}>Delete Task</button>
                        <button className="moveBtn" onClick={() => moveTaskUp(i)}>👆</button>
                        <button className="moveBtn" onClick={() => moveTaskDown(i)}>👇</button>
                    </li>)}
                </ol>
            </div>
        </>
    )

}