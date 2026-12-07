import { useState } from "react";
import { CartView } from "./components/CartView";
import { CatalogView } from "./components/CatalogView";

const initialCartItems = [
  // {
  //   product: {},
  //   quantity: 0,
  // }
];

export const CartApp = () => {

const [cartItems, setCartItems] = useState(initialCartItems);

const handlerAddProductCart = (product) => {

  const hasItem = cartItems.find( item => item.product.id === product.id );
  console.log("hasItem: ", hasItem);
  if(hasItem) {
    /*s  
    setCartItems([
        ...cartItems.filter( item => item.product.id !== product.id),
        {
          product,
          quantity: hasItem.quantity + 1,

        }
      ]);
      */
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

 return (
   <>
     <div>
        <h3>Cart App</h3>
        <CatalogView handler={handlerAddProductCart} />
        <div className="my-4 w-50">
          <CartView items={ cartItems } />
        </div>
     </div>
   </> 
 );
}