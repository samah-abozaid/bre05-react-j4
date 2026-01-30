//1- importer le state pour avoir des input modified:

// déjà : pas besoin de handle change on ne s'occupe que du submit
// ensuite la seule chose qui change c'est le is connected
// donc il suffit au submit de vérifier si il y a quelque chose dans les champs



//
import {useState} from 'react'

//2- créer le composante Login :

const LogIn=()=>{ 
   
   const [data , setData] =useState({email:"" , name:"" , isConnected:false});
 
// function pour prendre le changememnt de email
  const handelChangEmail= (event)=>{
       let newState = Object.assign({}, data, {
          email:event.target.email.value,
       });
  };
  // function pour prendre le changememnt de name
   const handelChangName= (event)=>{
       let newState = Object.assign({}, data, {
          name: event.target.name.value
       });
  };
  //*****************************************************
  //********************************************************
  
//   2- function pour inverser connection /deconnection 
  let newState;
  const toggleOpen = () => {
  if (data.isConnected === true) {
     newState = Object.assign({}, data, {
      isConnected: false
    });
  } else {
    newState = Object.assign({}, data, {
      isConnected: true
    });
  }
  setData(newState);
};
  //**********************************************************
  //***************************************************
   
   
   //function pour submit le formulaire:
  const handleSubmit =(event)=>{
        event.preventDefault();
         setData(newState);
  };

        if(data.isConnected === true){
           return(
    
               <p>Vous êtes connecté</p>
      
               ) 
        }else{
           return(
            < form onSubmit={handleSubmit}>
            <div>
            <label htmlFor="email">
            Email:
            </label>
            <input 
            name="email"
            id="email"
            type="email"
            onChange={handelChangEmail}
            />
            </div>
            
            <div>
             <label htmlFor="password">
              Password:
             </label>
             <input 
             type="password"
             name="password" 
             id="password"
         onChange={handelChangName}
        />
       </div>  
        <button type="submit" onClick={toggleOpen}>Connexion</button>
    </form> 
             
               
               ) 
        
        }
    
}

export default LogIn