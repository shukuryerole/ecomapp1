import Card from "./Card";
function Cardlist(props){
    const products =  props.products1;
    return(
        <>
        {
            products && products.map((p,ind)=>{//&&  means Shortcircut
                return(<Card{...p} key={ind}/>)//ind : means Index
            })
        }
       

        </>
    )
}
export default Cardlist;