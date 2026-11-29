import PropTypes from "prop-types";

export const RowItemView = ({ id,product, price, quantity, handlerDeleteItem }) => {

    if (import.meta.env.DEV) {
        PropTypes.checkPropTypes(
            RowItemView.propTypes,
            { product, price, quantity },
            "prop",
            "RowItemView"
        );
    }

    return (
        <>
            <tr>
              <td>{ product }</td>
              <td>{ price }</td>
              <td>{ quantity }</td>
              <td><button onClick={ () => handlerDeleteItem(id) } className="btn btn-danger">Eliminar</button></td>
            </tr>
        </>
    );
}

RowItemView.propTypes = {
    product: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired
}
