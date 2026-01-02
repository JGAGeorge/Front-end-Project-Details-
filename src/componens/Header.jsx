import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { BsCart3 } from "react-icons/bs";
import { useDispatch, useSelector } from 'react-redux';
import { LinkContainer } from 'react-router-bootstrap'
import { logout } from '../features/loginSlice';
import Badge from 'react-bootstrap/Badge';

function Header() {
    const dispatch = useDispatch()
    const {user} = useSelector(state => state.loginReducer)
    const {items} = useSelector(state => state.cartReducer)
    const totalItems = items.reduce((total, item) => total + item.quantity, 0);

    function handleLogout(){
        dispatch(logout())
    }
  return (
        <Navbar expand="lg" bg="light" sticky="top" className="bg-success-subtle">
            <Container>
                        <LinkContainer to="/">
                            <Navbar.Brand>
                                <img src="/naturina.png" alt="Logo" width="50" height="50" />
                            </Navbar.Brand>
                        </LinkContainer>
                        <Navbar.Toggle aria-controls="navbar-collapse" />

                <Navbar.Collapse id="navbar-collapse">
                    <Nav className="m-auto gap-4 align-items-center">
                        <LinkContainer to="/">
                        <Nav.Link>Home</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/products">
                        <Nav.Link>Products</Nav.Link>
                        </LinkContainer>
                        <LinkContainer to="/contact">
                        <Nav.Link>Contact</Nav.Link>
                        </LinkContainer>
                        {
                            user.name && <Nav.Link onClick={handleLogout}>Logout</Nav.Link>
                        }
                        <LinkContainer to="/cart">
                        <Nav.Link className="position-relative">
                            <BsCart3 size={25}/>
                        {totalItems > 0 && (
                            <Badge
                            bg="danger"
                                pill
                                className="position-absolute top-0 start-100 translate-middle"
                            >
                                {totalItems} 
                            </Badge>
                        )}
                        </Nav.Link>
                        </LinkContainer>

                        {
                            user.name ? <Nav.Link className='d-flex align-items-center  gap-2'><img className='rounded-circle' width={35} height={35} src={user.image} alt='img/user'/><span>Welcome {user.name}</span></Nav.Link> : 
                        <LinkContainer to="/login">
                        <Nav.Link>Login</Nav.Link>
                        </LinkContainer>
                        }
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
  );
}

export default Header;