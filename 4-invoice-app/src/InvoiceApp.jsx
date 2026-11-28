import { useState } from "react";
import { getInvoice } from "./services/getInvoice";
import { ClientView } from "./components/ClientView";
import { CompanyView } from "./components/CompanyView";
import { InvoiceView } from "./components/InvoiceView";
import { ListItemsView } from "./components/ListItemsView";
import { TotalView } from "./components/TotalView";

export const InvoiceApp = () => {

    const { id, name, total, client, company, items: itemsInitial } = getInvoice();

    const [formItemsState, setFormItemsState] = useState({
        productValue: '',
        priceValue: '',
        quantityValue: '',
    });

    const { productValue, priceValue, quantityValue } = formItemsState;

    // const [productValue, setProductValue] = useState('');
    // const [priceValue, setPriceValue] = useState(0);
    // const [quantityValue, setQuantityValue] = useState(0);
    
    const [items, setItems] = useState(itemsInitial);
    const [counter, setCounter] = useState(4);

     const onInputChange = ( { target: { name, value } } ) => { 
        console.log( name, ' : ', value );
        setFormItemsState( {
            ...formItemsState,
            [name]: value
        } );
    }


    /*
    const onProductChange = ( {target} ) => { 
        console.log( target.value );
        setProductValue( target.value );
    }

    const onPriceChange = ( {target} ) => { 
        console.log( target.value );
        setPriceValue( target.value );
    }

    const onQuantityChange = ( {target} ) => { 
        console.log( target.value );
        setQuantityValue( target.value );
    }
    */

    const onInvoiceItemsSubmit = (event) => {
        event.preventDefault();

        if(productValue.trim().length <= 1) { 
            alert('Error: Escribe el nombre de producto.');
            return; 
        }
        if(priceValue.trim().length < 1) {
            alert('Error: El precio debe ser mayor a 0.');
            return;
        }
        if(isNaN(priceValue.trim())) {
            alert('Error: El precio tiene que se un valor numerico.');
            return;
        } 
        if(quantityValue.trim() < 1) { 
            alert('Error: La cantidad debe ser mayor a 0.');
            return 
        };

        if(isNaN(quantityValue.trim())) { 
            alert('Error: La cantidad tiene que ser un valor numerico.');
            return; 
        }

        setItems([...items, { 
            id: counter, 
            product:productValue.trim(), 
            price: +priceValue.trim(), 
            quantity: parseInt(quantityValue.trim(),10) }]);

            // setProductValue('');
            // setPriceValue(0);
            // setQuantityValue(0);

            /*
            setFormItemsState({
                productValue: '',
                priceValue: '',
                quantityValue: '',
            });*/
            setCounter(counter + 1);
    }
    
    return (
        <>
            <div className="container">
                <div className="card my-3">
                    <div className="card-header">
                       <h1>Invoice App</h1>
                    </div>

                     <div className="card-header">
                       <InvoiceView id={id} name={name} />

                        <div className="row my-3">
                            <div className="col">
                                <ClientView title='Datos del Cliente' client={client} />
                            </div>
                            <div className="col">
                               <CompanyView title='Datos de la Empresa' company={company} />
                            </div>
                        </div>
                
                    <ListItemsView title='Productos de la Factura' items={items} />
                    <TotalView total={ total } />

                    <form className="w-50" onSubmit={ onInvoiceItemsSubmit }>
                        <input className="form-control m-3" type="text" 
                            name="product" value={productValue} 
                            placeholder="Producto" onChange={ onInputChange } />
                        <input className="form-control m-3" type="text" 
                            name="price" value={priceValue} 
                            placeholder="Precio" onChange={ onInputChange } />
                        <input className="form-control m-3" type="text" 
                            name="quantity" value={quantityValue} 
                            placeholder="Cantidad" onChange={ onInputChange } />
                            
                        <button type="submit" className="btn btn-primary m-3">Nuevo Items</button>
                    </form>

                </div>
            </div>
        </div>
        </>
    );
}   