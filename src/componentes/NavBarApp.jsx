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
            <Nav.Link href="/login" className="btn btn-outline me-2">Iniciar Sesión</Nav.Link>
            <Nav.Link href="/registro" className="btn btn-outline me-2">Registrarse</Nav.Link>
          </Nav>
    </Navbar.Collapse>
  </Container>
</Navbar>

  );
}

export default NavBarApp