import PropTypes from "prop-types";
import { RowItemView } from "./RowItemView";

export const ListItemsView = ({title, items, handlerDeleteItem}) => {

    if (import.meta.env.DEV) {
            PropTypes.checkPropTypes(
                ListItemsView.propTypes,
                { title, items },
                "prop",
                "ListItemsView"
            );
    }

    return (
        <>
            <h3>{ title }</h3>
            <table className="table table-striped table-hoover" border={1}>
                <thead>
                    <tr>
                    <th>Producto</th>
                    <th>Precio</th>
                    <th>Cantidad</th>
                    <th>Eliminar</th>
                    </tr>
                </thead>
                <tbody>
                    { items.map( ( { id, product, price, quantity } ) => 
                        (
                            <RowItemView 
                                key={id}
                                id={id}
                                product={product} 
                                price={price} 
                                quantity={quantity} 
                                handlerDeleteItem={ id => handlerDeleteItem(id) } 
                                />
                        ))
                    }
                </tbody>
            </table>
        </>
    );
}


ListItemsView.propTypes = {
    title: PropTypes.string.isRequired,
    items: PropTypes.array.isRequired
}
