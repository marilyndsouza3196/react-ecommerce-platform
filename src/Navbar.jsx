
// import { useContext } from "react";
// import CartContext from "./CartContext";
// const value = useContext(CartContext);
//     console.log(value.cartItems);
export default function Navbar({totalCartCount, navigate}){
    
    return(
        <>
        <h2>Cart Count: {totalCartCount}</h2>
  <button onClick={() => navigate("/cart")}>
  View Cart
</button>
        </>
    )
}