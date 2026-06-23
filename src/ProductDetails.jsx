 import { useEffect, useState } from "react";
 import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom"
 export default function ProductDetails( {setCartItems}){
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const[product, setProducts] = useState(null);
    const {id} = useParams();
    useEffect(()=>{
        async function fetchProductDetails(){
            try{
                const response = await fetch(`https://fakestoreapi.com/products/${id}`);
                const data = await response.json();
                setProducts(data);
                setLoading(false);
            }catch(error){
                    console.log(error);
                    setLoading(false);
            }
        }
        fetchProductDetails();
    },[id])
    if (loading) {
        return <h1>Loading Product...</h1>;
      }
     if(!product){
        return <h1>Product Not found</h1>
     }
    return(
        <>
        <div className="pdp-container">
        <div className="pdp-image" >
            <img src={product?.image} alt={product?.title}  width="200"/>
        </div>
        <div className="pdp-info"> 
            <h1>{product?.title}</h1>
            <p>{product?.description}</p>
            <h3>{product?.price}</h3>
            <p>{product?.category}</p>
        </div>
       
        </div>

        <button onClick={()=>{navigate("/")}}>Back</button>
        <button onClick={()=>{setCartItems((prev)=>{
            const existingProduct = prev.find((item)=>item.id === product.id)
            if(existingProduct){
             return   prev.map((item)=>{
                if(item.id=== product.id)
                    return {...item, quantity : item.quantity+1}
             })
            }
            else{
                return [
                    ...prev, {
                        ...product, quantity: 1
                    }
                ]
            }
        })}}>Add to cart</button>
        </>
    )
 }