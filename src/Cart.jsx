export default function Cart({totalCartCount, totalCartValue, cartItems, setCartItems}){
    return(
        <>
        <h2>Cart Count: {totalCartCount}</h2>
    {cartItems.map((item) => (
  <div key={item.id}>
    <h3>{item.title}</h3>
    <button onClick={()=>{setCartItems((prev)=>{
      return prev.map((cartItem)=>{
        if(cartItem.id===item.id) {return{
          ...cartItem, quantity: cartItem.quantity+1
        }}else return cartItem
        
      })
    })}}  >+</button>
    <p>Quantity: {item.quantity}</p>
    <button  onClick={()=>{setCartItems((prev)=>{
      // return prev.map((cartItem)=>{
      //   if(cartItem.id===item.id) {return{
      //     ...cartItem, quantity: cartItem.quantity-1
      //   }}else return cartItem
        
      // })
      if(item.quantity>1){
        return prev.map((cartItem)=>{
             if(cartItem.id===item.id) {return{
              ...cartItem, quantity: cartItem.quantity-1
             }}else return cartItem
            
           })
      }
      else if(item.quantity===1){
        return prev.filter((cartItem)=>{
          return cartItem.id !== item.id
        })
      }
    })}} >-</button>  
    <p>Original Price: {item.price}</p>
    <p>Price: ₹ {item.price*item.quantity}</p>
    <hr></hr>
    
  </div>
))}
<h1>Grand Total:{totalCartValue}</h1>
        </>
    )
}