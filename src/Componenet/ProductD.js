
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useApi } from "../useApi";

function ProductD(){

    const navigate = useNavigate();
    const params = useParams();
    console.log(params.pid);
    const{products} = useApi(`http://localhost:3000/products/${params.pid}`);
    console.log(products);
    return(
        <>
        <p>Product Details</p>
        {/* <h2>{products.id}</h2>
        <h2>{products.name}</h2>
        <h2>{products.price}</h2>
        <h2>{products.category}</h2> */}

        <div className="card" style={{width:500}}>
  <img className="card-img-top" src={products.img} alt="Card image"/>
  <div className="card-body">
    <h4 className="card-title">{products.name}</h4>
    <p className="card-text">{products.price}</p>
    <a href="#" className="btn btn-primary">Add to Cart</a>
    <button className="btn btn-primary"
    onClick={()=>
      setTimeout(()=>{
        navigate('/home')
      },2000)
    }
    
    >Go Back</button>
  </div>
</div>


        </>
    )
}
export default ProductD;