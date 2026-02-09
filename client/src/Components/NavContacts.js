import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';

const NavContacts = () => {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
        <Container>
          <Navbar.Brand href="#home">NavContacts</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link as={Link} to='/'>Home</Nav.Link>
            <Nav.Link as={Link} to='/ContactList'>Contact</Nav.Link>
            <Nav.Link as={Link} to='/AddContact'>AddContact</Nav.Link>
          </Nav>
        </Container>
      </Navbar>
  )
}

export default NavContacts
