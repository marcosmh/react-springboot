import { useNavigate } from "react-router-dom";
import { calculateTotal } from "../services/productService";

export const CartView = ({ handlerDelete, items = [] }) => {
  const total = calculateTotal(items);
  const navigate = useNavigate();

  const onDeleteProduct = (id) => {
    handlerDelete(id);
  } 

  const onCatalog = () => {
    navigate('/catalog');
  }

    return (
        <>
          <h3>Carro de Compras</h3>
          <table border="1" className="table table-striped table-hover">
            <thead>
               <tr>
                 <th>Producto</th>
                 <th>Precio</th>
                 <th>Cantidad</th>
                 <th>Total</th>
                 <th>Eliminar</th>
               </tr>
            </thead>
            <tbody>
                { items.map( (item) => (
                  <tr key={ item.product.id }>
                    <td>{ item.product.name }</td>
                    <td>{ item.product.price }</td>
                    <td>{ item.quantity }</td>
                    <td>{ item.quantity * item.product.price }</td>
                    <td>
                      <button onClick={ () => onDeleteProduct(item.product.id) } className="btn btn-danger">Eliminar</button>
                    </td>
                </tr>
                ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="3" className="text-end fw-bold">Total</td>
                <td colSpan="2" className="text-end fw-bold"  >$ { total.toFixed(2) } </td>
              </tr>
            </tfoot>
          </table>
          <button 
            className="btn btn-primary"
            onClick={onCatalog} >
             Seguir Comprando
          </button>
        </>
    );

}