import {Link} from "react-router-dom";

export default function ProductCard({product, selectedProduct }){
    return(

      <div className={`m-card-prod ${selectedProduct?.id === product.id? "active" : ""}`} key={product.id}>
      <div>
        <div>
          <img src={product.image || "https://placehold.co/300x300"} alt="" />
        </div>
        <h1>product name: {product.title}</h1>
        </div>
        <div>
        <h3>product price : {product.price}</h3>
        <p> Volume {product.volume}</p>
        </div>
        <div>
          {/* <button onClick={()=>setSelectedProduct(selectedProduct?.id === product.id? null:product)} className='m-card-button'><span>View Details</span></button> */}
          <Link to={`/product/${product.id}`}>
          <button className='m-card-button'>
          <span>View Details</span>
          </button>
          </Link>
        </div>
    </div>
    
    )
}