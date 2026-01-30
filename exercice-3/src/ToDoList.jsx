import {useState} from 'react'

// créer le composante to do list:

const ToDoList =()=>{
    
    const [task, setTask]  = useState("");
    const [toDosList, setToDosList] = useState([]);
    
    const handleChange = (event) => {
    setTask(event.target.value);
    }
    
    const handleSubmit=(event)=>{
        event.preventDefault;
        setTask(event.target.task.value);
       
    }
    
    while(handleSubmit){
         toDosList.push(task);
    }
    
 return(
     <article>
     <ul>
     {
      toDosList.map((todo, i)=>(<li key={i}> {todo}</li>))   
     }
     </ul>
     <form onSubmit={handleSubmit}>
     <label htmlFor="task">
        Tâche :
     </label>
      <input 
      type="text" 
      id="task"
      name="task"
       onChange={handleChange}
      />
     <button type="submit">Valider</button>
     
     </form>
     </article>
     )
}

export  default ToDoList 

