import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { BsCart3 } from "react-icons/bs";
import { LinkContainer } from 'react-router-bootstrap'

function Header() {
  return (
    <div class="container-fluid sticky-top bg-success-subtle">
        <div className="container">
            <nav class="navbar navbar-expand-lg navbar-light">
                <a href="/" className="navbar-brand">
                    <h1><img src="/naturina.png" alt="img/logo" width="50" height="50" /></h1>
                </a>
                <button type="button" class="navbar-toggler ms-auto me-0" data-bs-toggle="collapse"
                    data-bs-target="#navbarCollapse">
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarCollapse">
                    <div class="navbar-nav m-auto gap-5">
                        <LinkContainer to="/">
                        <Nav.Link>Home</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/products">
                        <Nav.Link>Products</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/contact">
                        <Nav.Link>Contact</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/login">
                        <Nav.Link>Login</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/cart">
                        <Nav.Link><BsCart3/></Nav.Link>
                        </LinkContainer>
                    </div>
                </div>
            </nav>
        </div>
    </div>
  );
}

export default Header;