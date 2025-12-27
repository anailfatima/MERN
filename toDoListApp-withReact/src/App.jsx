import React, { useState } from 'react'
import './App.css'

export default function App() {
  let [toDoList, settoDoList] = useState([]);

  let saveToDoList = (event) => {


    let taskNameFetch = event.target.taskName.value;  //target is 'form' , 'taskName' is the attribute of the form , 'value' is the value of taskName attribute
    if (!toDoList.includes(taskNameFetch)) {
      let completeList = [...toDoList, taskNameFetch];
      settoDoList(completeList);
    }
    
    else {
      alert("Task of this name already exists");
    }
        event.preventDefault();

  }

  return (
    <div>
      <h1 style={{ textAlign: 'center' }} >To Do List</h1>
      <form onSubmit={saveToDoList}>
        <input type="text" name="taskName" />
        <button>Save</button>
      </form>

      <ul>
      {toDoList.map((value, i) => (
        <ToDoListComp 
          value={value} 
          key={i} 
          index={i} 
          fullList={toDoList} 
          settoDoList={settoDoList} 
        />
      ))}
    </ul>
    </div>
  )
}

function ToDoListComp({ value, index, fullList ,settoDoList}) {
  
  let [taskStatus, setTaskStatus] = useState(false);

  let deleteTask =()=>{
    let newList = fullList.filter((v, i) => i != index);
    settoDoList(newList);
  }

  return (
    <li className={(taskStatus) ? 'taskCompleted' : ''} onClick={() => setTaskStatus(!taskStatus)}>
      {value}
      <span onClick={deleteTask}>&times;</span>
    </li>
  )
}