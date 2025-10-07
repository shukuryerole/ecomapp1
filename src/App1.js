import { useEffect, useState } from "react";
import Cardlist from "./Cardlist";
import { useApi } from "./useApi";

function App1(){
    // const[products,setProduct] = useState([])//long hand
    const[url,setUrl] = useState('http://localhost:3000/products')
    const{products,loading} = useApi(url);//Short Hand in useApi file

    // Long hand
    // useEffect(()=>{
    //     fetch(url)
    //     .then((d)=>d.json())
    //     .then((res)=>setProduct(res))
    // },[url])
    // console.log(products);
    return(
        <>
        <div id="btn1">
            <button className="btn btn-success b1"
            onClick={()=>setUrl("http://localhost:3000/products")}
            >All products</button>

            <button className="btn btn-danger  b1"
            onClick={()=>setUrl('http://localhost:3000/products?category=mobile')}
            >mobile</button>

            <button className="btn btn-primary  b1"
            onClick={()=>setUrl('http://localhost:3000/products?category=lapot')}
            >laptop</button>

            <button className="btn btn-warning  b1"
            onClick={()=>setUrl('http://localhost:3000/products?category=watch')}
            >watch</button>

            <button className="btn btn-info  b1"
            onClick={()=>setUrl('http://localhost:3000/products?category=tv')}
            >tv</button>
        </div>
        <div className="c">
            {
                loading && <div class="spinner-border text-warning"></div>
            }
        <Cardlist products1 = {products}/>
        </div>

        </>
    )
}
export default App1;