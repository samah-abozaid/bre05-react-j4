//1- import useState:

import {useState} from 'react'
//2- créer le composante form:

function Note(){
   
   const[message, setMessage]= useState("");
   
   const handleChange =(event)=>{
       setMessage(event.target.value);  
       console.log(event.target.value);
   };
   

   
    return(
        <div>
        <p>{message}</p>
        
        <form>
         <label htmlFor="message">
           Message :
    </label>
    
     <input
          name="message"
          id="message"
          type="text"
          value={message}
          onChange={handleChange}
          	       
                />
          <button type="submit">Valider</button>     
        </form>
        </div>
        
        )
}

export  default Note 