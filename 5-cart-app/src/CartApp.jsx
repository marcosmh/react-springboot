export const CartApp = () => {
 return(
   <>
     
     <div>
        <h3>Cart App</h3>
        <div className="row">
          <div className="col-4 my-2">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Teclado Mecanico RGB</h5>
                <p className="card-text">Teclado Mecanico con luces RGB switches cherry red</p>
                <p className="card-text">$1000.00</p>
                <button className="btn btn-primary">Agregar</button>
              </div>
            </div>
          </div>
          <div className="col-4 my-2">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Samsung Smart TV 55</h5>
                <p className="card-text">Pantalla resolución 4K Ultra HD (3840 x 2160 píxeles) Tizen OS</p>
                <p className="card-text">$3000.00</p>
                <button className="btn btn-primary">Agregar</button>
              </div>
            </div>
          </div>
          <div className="col-4 my-2">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Audifono Bluetooth Sony</h5>
                <p className="card-text">Audífonos intraurales (True Wireless), modo sonido ambiente y hasta 22 horas de autonomía total con estuche</p>
                <p className="card-text">$770.00</p>
                <button className="btn btn-primary">Agregar</button>
              </div>
            </div>
          </div>
          <div className="col-4 my-2">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Memoria Corsair 8GB DRR5</h5>
                <p className="card-text">Módulo compacto (SO-DIMM) a 4800 MHz y 1.1 DDR5</p>
                <p className="card-text">$3000.00</p>
                <button className="btn btn-primary">Agregar</button>
              </div>
            </div>
          </div>
          <div className="col-4 my-2">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Asus Nvidia RTX</h5>
                <p className="card-text">Opción equilibrada de dos ventiladores Axial-tech con memoria GDDR7 ultrarrápida y 3840 núcleos CUDA para juegos competitivos y edición ligera.</p>
                <p className="card-text">$5000.00</p>
                <button className="btn btn-primary">Agregar</button>
              </div>
            </div>
          </div>
          <div className="col-4 my-2">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">CPU Intel Core i5</h5>
                <p className="card-text">Modelo desbloqueado para gaming exigente y edición con 14 núcleos (6P + 8E), 20 hilos, reloj hasta 5.3 GHz y gráficos integrados UHD 770</p>
                <p className="card-text">$4000.00</p>
                <button className="btn btn-primary">Agregar</button>
              </div>
            </div>
          </div>
        </div>

        <div className="my-4 w-50">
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
                <tr>
                  <td>Producto</td>
                  <td>Precio</td>
                  <td>Cantidad</td>
                  <td>Total</td>
                  <td>Eliminar</td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td colSpan="3" className="text-end fw-bold">Total</td>
                <td colSpan="2" className="text-end fw-bold"  >$5000.00</td>
              </tr>
            </tfoot>
          </table>
        </div>
     </div>
   </> 
 );
}