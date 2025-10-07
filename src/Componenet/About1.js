import { useForm } from "react-hook-form";

function About1(){//This is one react component which name is About1
    const{register,handleSubmit,formState:{errors}} = useForm();//Herre is the call of the useForm and its taken three thing from the useForm()
                                                                //register:It is used to connect Input field With the react Hook Form
                                                                //handleSubmit: When the form Submit it will Handle the data 
                                                                //errors:When Validation fails then error message show here

    const onSubmitHandler =(data)=>{//After the sumbimmison of the form this function will be run
        console.log(data);//It show the form data
    }
    return(
        <>
         <form onSubmit={handleSubmit(onSubmitHandler)}>{/*//Here is the connection of onSumbit (event) with the handleSubmit Function :HandleSubmit Internally check the form data if all data are valid then it call the onSubmitHandler*/}
            <input type="text"{...register('fname',{required:"This is mandatory!!!"})}/>
            {errors.fname && <p>{errors.fname.message}</p>}
            <br/><br/>

            <input type="text"{...register('lname',{required:"This is mandatory!!!",pattern:/^[A-Za-z]+$/i})}/>
            {errors.lname && <p>{errors.lname.message}</p>}
            <br/><br/>

            <input type="email"{...register('email')}/>
            <br/><br/>

            <input type="password"{...register('password',{required:"This is mandatory!!!",
            minLength:{
                value:3,
                message:"length Should be 3"
            },maxLength:{
                value:9,
                message:"Max lenght should be 9"
                
            }})}
            />
            {errors.password && <p>{errors.password.message}</p>}
            <br/><br/>

            <input type="number"
            {...register('age',{required:"This is mandatory!!!",
                min:{
                value:18,
                message:"age Should be 18"
            },max:{
                value:65,
                message:"Max age should be 65"
                
            }})}
            />
            {errors.age && <p>{errors.age.message}</p>}
            <br/><br/>

            <button>submit</button>
        </form>

        </>
    )
}
export default About1;