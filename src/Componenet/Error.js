import { useRouteError } from "react-router-dom";

function Error(){
    const err = useRouteError();
    console.log(err);

    return(
        <>
        <h1>{err.status}</h1>
        <h2>{err.statusText}</h2>
        <p>{err.data}</p>
        <img src="https://thumbs.dreamstime.com/b/error-rubber-stamp-word-error-inside-illustration-109026446.jpg"></img>
        
        </>
    )
}
export default Error;