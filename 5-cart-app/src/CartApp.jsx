import { useState } from "react";
import { CartView } from "./components/CartView";
import { CatalogView } from "./components/CatalogView";

const initialCartItems = JSON.parse(sessionStorage.getItem("cart")) || [];
console.log("initialCartItems: ", initialCartItems);
              
export const CartApp = () => {

const [cartItems, setCartItems] = useState(initialCartItems);

const handlerAddProductCart = (product) => {  

  const hasItem = cartItems.find( item => item.product.id === product.id );
  console.log("hasItem: ", hasItem);
  if(hasItem) {
     setCartItems( 
      cartItems.map( (i) => {
        if(i.product.id === product.id) {
          i.quantity = i.quantity + 1;
        }
        return i;
      }))

  } else {
      setCartItems( [
        ...cartItems, 
        { 
          product, 
          quantity: 1,
        }
      ]);
  }
};

const handlerDeleteProductCart = (id) => {
  setCartItems([
    ...cartItems.filter( item => item.product.id !== id ),
  ]);

}

 return (
   <>
     <div className="container my-4">
        <h3>Cart App</h3>
        <CatalogView handler={handlerAddProductCart} />

        { cartItems?.length <= 0 || 
          ( <div className="my-4 w-50">
             <CartView items={ cartItems } handlerDelete={handlerDeleteProductCart} />
            </div> 
         ) 
        }
     </div>
   </> 
 );
}