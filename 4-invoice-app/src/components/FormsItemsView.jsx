import { useEffect, useState } from "react";

export const FormsItemsView = ( {handler} ) => {

    const [formItemsState, setFormItemsState] = useState({
        product: '',
        price: '',
        quantity: '',
    });

    const { product, price, quantity } = formItemsState;

    useEffect( () => {
        // console.log('El precio ha cambió');
    }, [price]);

    useEffect( () => {
        // console.log('El formItemsState ha cambió');
    }, [formItemsState]);

    const onInputChange = ( { target: { name, value } } ) => { 
        console.log( name, ' : ', value );
        setFormItemsState( {
            ...formItemsState,
            [name]: value
        } );
    }

    const onInvoiceItemsSubmit = (event) => {
        event.preventDefault();

        if(product.trim().length <= 1) { 
            alert('Error: Escribe el nombre de producto.');
            return; 
        }
        if(price.trim().length < 1) {
            alert('Error: El precio debe ser mayor a 0.');
            return;
        }
        if(isNaN(price.trim())) {
            alert('Error: El precio tiene que se un valor numerico.');
            return;
        } 
        if(quantity.trim() < 1) { 
            alert('Error: La cantidad debe ser mayor a 0.');
            return 
        };

        if(isNaN(quantity.trim())) { 
            alert('Error: La cantidad tiene que ser un valor numerico.');
            return; 
        }

        handler(formItemsState);

        setFormItemsState({ 
            product: '',
            price: '',
            quantity: '',
        });

    }

    return (
        <>
        <form className="w-50" onSubmit={ onInvoiceItemsSubmit }>
            <input className="form-control m-3" type="text" 
                name="product" value={product} 
                placeholder="Producto" onChange={ onInputChange } />
            <input className="form-control m-3" type="text" 
                name="price" value={price} 
                placeholder="Precio" onChange={ onInputChange } />
            <input className="form-control m-3" type="text" 
                name="quantity" value={quantity} 
                placeholder="Cantidad" onChange={ onInputChange } />
                
            <button type="submit" className="btn btn-primary m-3">Nuevo Items</button>
        </form>
        </>
    );
}