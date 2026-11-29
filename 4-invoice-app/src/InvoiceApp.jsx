import { useEffect, useState } from "react";
import { getInvoice, calculateTotal } from "./services/getInvoice";
import { ClientView } from "./components/ClientView";
import { CompanyView } from "./components/CompanyView";
import { InvoiceView } from "./components/InvoiceView";
import { ListItemsView } from "./components/ListItemsView";
import { TotalView } from "./components/TotalView";
import { FormsItemsView } from "./components/FormsItemsView";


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

    const [activeForm, setActiveForm] = useState(false);

    const [total, setTotal] = useState(0);

    const [counter, setCounter] = useState(4);

    const [invoice, setInvoice] = useState( invoiceInitial );

    const [items, setItems] = useState([]);
    
    const { id, name, client, company } = invoice;

    useEffect(() => {
        const data = getInvoice();
        console.log(data);
        setInvoice(data);
        setItems(data.items);
    },[]);

    useEffect( () => {
        // console.log('El counter ha cambió');
    }, [counter]);

     useEffect( () => {
        setTotal(calculateTotal(items));
        // console.log('Los items ha cambió');
    }, [items]);

    const handlerAddItems = ({ product, price, quantity}) => {
        
        setItems([...items, { 
            id: counter, 
            product:product.trim(), 
            price: +price.trim(), 
            quantity: parseInt(quantity.trim(),10) 
        }]);

        setCounter(counter + 1);
    }

    const handlerDeleteItem = (id) => {
        setItems( items.filter( item => item.id !== id ) );
    }

    const onActiveForm = () => {
        setActiveForm(!activeForm);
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
                
                    <ListItemsView title='Productos de la Factura' items={items} handlerDeleteItem={ id => handlerDeleteItem(id) } />
                    <TotalView total={ total } />
                    <button onClick={ onActiveForm } className="btn btn-secondary">
                        { !activeForm ? 'Agregar Item' : 'Cerrar Form'}  
                    </button>
                    { !activeForm || <FormsItemsView handler={ handlerAddItems } /> }
                </div>
            </div>
        </div>
        </>
    );
}   