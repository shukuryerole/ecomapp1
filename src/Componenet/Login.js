import { useState } from "react";
//Single line form Input
function Login(){
        const[username,setUsername] = useState("Shukur");//set setUsername Use to update the value of the usestate huk
        const onSubmitHandler = (event)=>{//When the form submit this funcion will be run
            event.preventDefault();//it is used to stop the page reload
            console.log(username);
        }
        const onchangeHandler = (event)=>{//when value was change in the input field this function will be run 
            setUsername(event.target.value)//it take this new value which in the input field and send to the usestate huk
            console.log(username);//Which value comes in the usestate it will be print it
        }
    
        return(
    <>
   <form onSubmit={onSubmitHandler}>
    <input type="text" name="username" onChange={onchangeHandler}value={username}/>
    <button>submit</button>
   </form>
    </>)
}

export default Login;