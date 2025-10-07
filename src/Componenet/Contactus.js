import { useState } from "react";

function Contactus(){
    const [task, setTasks] = useState([
        {name: "Task 1", status: "done"},
        {name: "Task 2", status: "not done"},
        {name: "Task 3", status: "done"},
    ]);
    //Toggle status Function
    const ToggleStatus = (index) => {
        //Create a new array with updated task status
    const updatedTasks = task.map((task,i)=>{
        if(i === index){
            return{
                ...task,
                status: task.status === "done" ? "not done" : "done"
            };
        }
        return task;
    });
    //update state 
    setTasks(updatedTasks);
    };
    return(
        <div>
            <h2> Employye Task List</h2>
            <ul>
                {task.map((task, index)=>(
                    <li key={index}>
                        <strong>{task.name}</strong> - <em>{task.status}</em>
                        <button onClick={()=> ToggleStatus(index)} style={{marginLeft: '10px'}}>
                            Toggle status
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}
export default Contactus;