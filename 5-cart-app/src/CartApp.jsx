import { useEffect, useReducer } from "react";
import { CartView } from "./components/CartView";
import { CatalogView } from "./components/CatalogView";
import { itemsReducer } from "./reducer/itemsReducer";
import { AddProductCart, UpdateQuantityProductCart, DeleteProductCart  } from "./reducer/itemsActions";

const initialCartItems = JSON.parse(sessionStorage.getItem("cart")) || [];
console.log("initialCartItems: ", initialCartItems);
              
export const CartApp = () => {

const [cartItems, dispatch] = useReducer(itemsReducer, initialCartItems);

 useEffect( () => {
    sessionStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

const handlerAddProductCart = (product) => {  

  const hasItem = cartItems.find( item => item.product.id === product.id );
  console.log("hasItem: ", hasItem);
  if(hasItem) {
      dispatch({
        type: UpdateQuantityProductCart,
        payload: product,
      });

  } else {
      dispatch({
        type: AddProductCart,
        payload: product,
      });
  }
};

const handlerDeleteProductCart = (id) => {
  dispatch({
    type: DeleteProductCart,
    payload: id,
  });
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