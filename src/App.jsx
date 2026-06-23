
import {useMemo, useEffect,useState , } from 'react';
import { useNavigate } from "react-router-dom";
import './App.css'
import ProductCard from './ProductCard';
import { Routes, Route } from "react-router-dom";
import ProductDetails from './ProductDetails';
import Cart from './Cart';
import Navbar from './Navbar';
import { useContext } from "react";
import CartContext from "./CartContext";

function App() {
//  const products = [ { id: 1, name: "Apple",volume:4, price: 20 }, { id: 2, name: "Mango",volume:5, price: 30 }, { id: 3, name: "Banana",volume:6, price: 20 }, { id: 4, name: "Pear",volume:7, price: 50 }, { id: 5, name: "Grapes",volume:3, price: 60 } ];
const [products, setProducts] = useState([]); 
const[selectedProduct , setSelectedProduct]= useState(null);
const [selectedCategory, setSelectedCategory] =useState("all");
  const[sortOrder, setSortOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading ] = useState(true);
  const [error, setError] = useState(false);
  //const[cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();
  const { cartItems, setCartItems } = useContext(CartContext);
  console.log(cartItems)
  
  console.log(products);
  useEffect(()=>{
    // fetch("https://fakestoreapi.com/products")
    // .then((response) => response.json())
    // .then((data) => {
    //   setProducts(data);
    //   setLoading(false);
    // }).catch(() => {
    //   setError(true);
    //   setLoading(false);
    // });
    async function fetchProducts() {
      try{
        const response = await fetch("https://fakestoreapi.com/products")
      const data = await response.json();
      setProducts(data);
      setLoading(false);
      }catch(error){
        console.log(error);
        setError(true);
        setLoading(false);
      }
    }
    fetchProducts();
  },[])

  // const filteredProducts = products.filter((products)=>{
  //   return products.title.toLowerCase().includes(searchTerm.toLowerCase())})

  const filteredProducts = products.filter((product) => {

    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
  
    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;
  
    return matchesSearch && matchesCategory;
  });
  
    const sortedProducts = useMemo(() => {
      return [...filteredProducts].sort((a, b) => {
        if (sortOrder === "high") return a.price - b.price;
        if (sortOrder === "low") return b.price - a.price;
    
        return 0;
      });
    }, [filteredProducts, sortOrder]);

  // const filteredProducts = products.filter((product)=>{
  //   return product.name.toLowerCase().includes(searchTerm.toLowerCase());
  // })
  
  // const sortedProducts = [...filteredProducts].sort((a,b)=>{
  //   if(sortOrder==="high") return a.price - b.price ;
  //   if(sortOrder==="low") return b.price - a.price;
  //   return 0;
  // });
  const totalCartCount = cartItems.reduce((total, item)=>{
    return total + item.quantity;
  }, 0)
  const totalCartValue = cartItems.reduce((total, item)=>{
  return total+(item.quantity * item.price)
},0)
  if (loading) {
    return <h1>Loading...</h1>;
  }
  if (error) {
    return <h1>Something went wrong</h1>;
  }
  return (
   
 
      <>
<Routes>

<Route
  path="/"
  element={
    <>
  <Navbar totalCartCount ={totalCartCount} navigate={navigate}></Navbar>
      <div className="controls">
    <input type="search" value={searchTerm} onChange={(e)=>{setSearchTerm(e.target.value)}}/>
    <select  onChange={(e)=>{setSortOrder(e.target.value)}}>
      <option value="">Sort</option>
      <option value="high">Low to High</option>
      <option value="low">High to Low</option>
    </select>
    <select value={selectedCategory} onChange={(e)=>{setSelectedCategory(e.target.value)}}>
      <option value="all">ALL</option>
      <option value="men's clothing">MEN'S CLOTHING</option>
      <option value="women's clothing">Women's Clothing</option>
      <option value="electronics">Electronics</option>
      <option value="jewelery">Jewelery</option>
    </select>
    <button
  type="button"
  onClick={() => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSortOrder(null);
  }}
>
  Cancel
</button>
</div>

<div className='m-card-list-prod'> 
        {sortedProducts.map((product)=>(
           <ProductCard key={product.id} product={product} setSelectedProduct={setSelectedProduct} selectedProduct={selectedProduct}></ProductCard>
        ))}
    </div>
    </>
  }
/>

<Route
  path="/product/:id"
  element={<ProductDetails  setCartItems={setCartItems}/>}
/>
<Route
  path="/cart"
  element={
<>
{cartItems.length === 0 ? (

<h1>Cart is empty</h1>

) : (
  <>
<Cart totalCartCount={totalCartCount} totalCartValue={totalCartValue}  setCartItems={setCartItems} cartItems={cartItems}></Cart>
</>)}
</>

  }
/>
</Routes>

    

    {/* {selectedProduct&&
    (
      <div className='product-details'>
        <div className="product-details-content">
        <h2>{selectedProduct.title}</h2>
        <img src={selectedProduct.image}
        alt={selectedProduct.title}
        width="200"
        ></img>
        <p>{selectedProduct.description}</p>
        <h3> ₹ {selectedProduct.price}</h3>
        <p>Category: {selectedProduct.category}</p>
        </div>
        </div>
    )
    // <h2> Selected:   {selectedProduct.title} </h2>
    } */}
    
    </>
    

  )
}

export default App
