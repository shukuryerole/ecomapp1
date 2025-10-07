import { useState } from "react";
 //Multiple  line form input
function About(){
    const[formData,setformData] = useState(//we created one state object //setformData this function  is used to work update the object
        {
            fname:'',
            lname:'',
            email:'',
            password:'',
            address:'',
            city:'',
            sub:false
        });
    const[error,setError] = useState({});//this is another usestate for error when user put the wrong data this error message will save here 
    const onSubmitHandler = (event) =>{//this function will run  after the form submission
        event.preventDefault();//it will stopt the page reloading
        setError({});//it remove first prevoues error
        console.log(formData);//it print the curent data of the form
        if(formData.fname === '' || formData.fname === null){//when fname is blank it print cant be blank
            // alert("Cant be Blank");
            setError({
                fname:'Cant be blank'
            })
        }else if(formData.password.length < 3 || formData.password.length > 9){//when password will lessthen 3 or = or greater then nine it print the error:Should be in in range
            // alert("Sholud be in range")
            setError({
                password:"Should be in range"
               
            })
            
        }
        else{
            console.log(formData);//if all right it will store data in the console
        }
        return;
    }
    const onchangeHandler = (event)=>{//this function will be run after the changing in the input filed
        setformData({
            ...formData,//it store the old data
            [event.target.name] :event.target.type==='checkbox'? event.target.checked  : event.target.value//which input have name (fname,iname,email..) it will save the new value otherwise it takes it value
        })
    }
    return(
       
        <>
        <form onSubmit={onSubmitHandler}>
          <input name="fname"onChange={onchangeHandler}value={formData.fname}/>
          <br/><br/>
         <p style={{color:'red'}}>{error.fname}</p>


          <input name="lname" onChange={onchangeHandler} value={formData.lname}/> 
          <br/><br/>

          <input name="email" onChange={onchangeHandler} value={formData.email}/>
          <br/><br/>

          <input name="password" onChange={onchangeHandler} value={formData.password}/>
          <br/><br/>
          <p style={{color:'red'}}>{error.password}</p>


          <textarea name="address" onChange={onchangeHandler} value={formData.address}/>
          <br/><br/>

          <select name="city" onChange={onchangeHandler} value={formData.city}>
            <option value="Pune">pune</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Latur">Latur</option>
          </select>
          <br/><br/>

          <input type="checkbox" name="sub" onChange={onchangeHandler} checked={formData.sub}/>
          <br/><br/>
         

          <button>submit</button>

        </form>
        <p>{JSON.stringify(formData)}</p>
       
        </>
    )
}
export default About;
