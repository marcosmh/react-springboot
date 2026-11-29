import { useEffect, useState } from "react";
import { getInvoice, calculateTotal } from "./services/getInvoice";
import { ClientView } from "./components/ClientView";
import { CompanyView } from "./components/CompanyView";
import { InvoiceView } from "./components/InvoiceView";
import { ListItemsView } from "./components/ListItemsView";
import { TotalView } from "./components/TotalView";


const invoiceInitial = { 
        id: 0,
        name: '',
        client: {
            name: '',
            lastName: '',
            address: {
                country: '',
                city: '',
                street: '',
                number: 0
            },
        },
        company: {
            name: '',
            fiscalNuber: 0
        },
        items: []
};

export const InvoiceApp = () => {

    const [total, setTotal] = useState(0);

    const [counter, setCounter] = useState(4);

    const [invoice, setInvoice] = useState( invoiceInitial );

    const [items, setItems] = useState([]);

    const [formItemsState, setFormItemsState] = useState({
        product: '',
        price: '',
        quantity: '',
    });

    const { id, name, client, company } = invoice;

    const { product, price, quantity } = formItemsState;

    useEffect(() => {
        const data = getInvoice();
        console.log(data);
        setInvoice(data);
        setItems(data.items);
    },[]);

    useEffect( () => {
        // console.log('El precio ha cambió');
    }, [price]);

    useEffect( () => {
        // console.log('El formItemsState ha cambió');
    }, [formItemsState]);

    useEffect( () => {
        // console.log('El counter ha cambió');
    }, [counter]);

     useEffect( () => {
        setTotal(calculateTotal(items));
        // console.log('Los items ha cambió');
    }, [items]);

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

        setItems([...items, { 
            id: counter, 
            product:product.trim(), 
            price: +price.trim(), 
            quantity: parseInt(quantity.trim(),10) 
        }]);

        setFormItemsState({ 
            product: '',
            price: '',
            quantity: '',
        });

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

                </div>
            </div>
        </div>
        </>
    );
}   