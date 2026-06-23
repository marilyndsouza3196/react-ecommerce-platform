import { createContext } from "react";
import { useState } from "react";
const CartContext = createContext();

function CartProvider({children}) {
    const [cartItems, setCartItems] = useState([])
    return(
        <CartContext.Provider value={{
            cartItems,
            setCartItems
          }}
        >
    {children}
        </CartContext.Provider>
    )
    
  }

export default CartContext;
export { CartProvider };