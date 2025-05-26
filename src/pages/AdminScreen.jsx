import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import users from "../assets/usersData";
import UsersTable from "../componentes/UsersTable";
import ProductsTable from "../componentes/ProductsTable";
import ellas0mesa2 from '../assets/info-ellas0mesa2';
import ellos0mesa2 from '../assets/info-ellos0mesa2';
import ellas2a12 from '../assets/info-ellas2a12';
import ellos2a12 from '../assets/info-ellos2a12';
import accycalzados from '../assets/info-accycalzados';
import ajuares from '../assets/info-ajuares';

function AdminScreen() {
  return (
    <Tabs
      defaultActiveKey="Products"
      id="uncontrolled-tab-example"
      className="mb-3 mt-2"
    >
      <Tab eventKey="Products" title="Productos">
        <Tabs
          defaultActiveKey="ellos0a2"
          id="uncontrolled-tab"
          className="mb-3 mt-2"
        >
          <Tab eventKey="ellos0a2" title="Ellos de 0 a 2 años">
            <div className='container mt-4'>
              <h2>Ellos de 0 a 2 años</h2>
              <ProductsTable products={ellos0mesa2}/>
            </div>
          </Tab>

          <Tab eventKey="ellas0a2" title="Ellas de 0 a 2 años">
            <div className='container mt-4'>
              <h2>Ellas de 0 a 2 años</h2>
              <ProductsTable products={ellas0mesa2}/>
            </div>
          </Tab>

          <Tab eventKey="ellos2a12" title="Ellos de 2 a 12 años">
            <div className='container mt-4'>
              <h2>Ellos de 2 a 12 años</h2>
              <ProductsTable products={ellos2a12}/>
            </div>
          </Tab>

          <Tab eventKey="ellas2a12" title="Ellas de 2 a 12 años">
            <div className='container mt-4'>
              <h2>Ellas de 2 a 12 años</h2>
              <ProductsTable products={ellas2a12}/>
            </div>
          </Tab>

          <Tab eventKey="accycalzados" title="Accesorios y Calzados">
            <div className='container mt-4'>
              <h2>Accesorios y Calzados</h2>
              <ProductsTable products={accycalzados}/>
            </div>
          </Tab>

          <Tab eventKey="ajuares" title="Ajuares">
            <div className='container mt-4'>
              <h2>Ajuares</h2>
              <ProductsTable products={ajuares}/>
            </div>
          </Tab>
        </Tabs>
      </Tab>

      <Tab eventKey="Users" title="Usuarios">
        <div className='container mt-4'>
          <h2>Administracion de Usuarios</h2>
          <UsersTable users={users} />
        </div>
      </Tab>
    </Tabs>
  );
}

export default AdminScreen;