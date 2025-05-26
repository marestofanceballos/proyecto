import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import logo from '../assets/logito.png'
import { FaCartShopping } from "react-icons/fa6";
import '../styles/navbar.css';




const NavBarApp = () => {
//contenido javascript
const token = localStorage.getItem("token") || null;


//luego del return va contenido jsx (html + xml)
  return (
    <Navbar expand="lg" className="custom-navbar">
  <Container>
    <Navbar.Brand href="/">
      <img
        src={logo}
        alt="logito"
        width="70"
        className="d-inline-block align-text-top"
      />
    </Navbar.Brand>
    <Navbar.Toggle aria-controls="navbarScroll" />
    <Navbar.Collapse id="navbarScroll">
      <Nav
        className="ms-auto my-2 my-lg-0"
        navbarScroll
      >
        <Nav.Link href="/">Inicio</Nav.Link>
        <Nav.Link href="contacto">Contacto</Nav.Link>
        
        <NavDropdown title="Productos" id="navbarScrollingDropdown">
        <NavDropdown.Item href="ellas0a2" className="custom-dropdown-item">Ellas - 0 a 2 años</NavDropdown.Item>
        <NavDropdown.Item href="ellas2a12" className="custom-dropdown-item">Ellas - 2 a 12 años</NavDropdown.Item>
        <NavDropdown.Item href="ellos0a2" className="custom-dropdown-item">Ellos - 0 a 2 años</NavDropdown.Item>
        <NavDropdown.Item href="ellos2a12" className="custom-dropdown-item">Ellos - 2 a 12 años</NavDropdown.Item>
          <NavDropdown.Item href="ajuares" className="custom-dropdown-item">Ajuares</NavDropdown.Item>
          <NavDropdown.Item href="accycalzados" className="custom-dropdown-item">Acc. y Calzados</NavDropdown.Item>
        </NavDropdown>
      </Nav>
      <Form className="d-flex">
        <Form.Control
          type="search"
          placeholder="Buscar..."
          className="me-2"
          aria-label="Search"
        />
        <Button className="btn-outline-dark">
          <i className="bi bi-search lupa-icono"></i>
        </Button>
       </Form>
       <Nav.Link href="carrito" className="btn btn-outline-dark ms-2">
        <Button className="btn-outline-dark">
          <FaCartShopping/>
        </Button>
        </Nav.Link>
        <Nav className="ms-3">
            {/* necesito que si token es null me muestre los botones --- usen operadores condicionales  */}
            {/* pero si token es true: me oculte el boton registrarse y que el boton que dice iniciar sesion diga cerrar sesion */}
            <Nav.Link href="/login" className="btn btn-outline me-2">Iniciar Sesión</Nav.Link>
            <Nav.Link href="/registro" className="btn btn-outline me-2">Registrarse</Nav.Link>
            {/* si yo estoy con mi usuario iniciado sesion, quiero ver un boton que diga mi perfil y me lleve a una page que me muestre mi perfil - EN LA PAGINA MI PERFL ME VA A MOSTRAR MI NOMBBRE, MI APELLIDO, MI FOTO DE PERIFL Y UN BOTON QUE DIGA CAMBIAR CONTRASEÑA*/}
          </Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>

  );
}

export default NavBarApp