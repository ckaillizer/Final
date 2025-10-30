import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useNavigate} from "react-router"

export const Navigation = () => {
  let navigate = useNavigate()
    return (
        <Navbar collapseOnSelect expand="lg" bg='dark' data-bs-theme= "dark">
      <Container>
        <Navbar.Brand onClick={() => navigate('/')}>Music Playlist Manager</Navbar.Brand>
        <Navbar.Toggle aria-controls="responsive-navbar-nav" />
        <Navbar.Collapse id="responsive-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate('/home')}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate('/album')}>Album</Nav.Link>
            <NavDropdown title="Music_Playlist" id="collapsible-nav-dropdown">
              <NavDropdown.Item onClick={() => navigate('/song')}>Song</NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate('/artist')}>
                Artist
              </NavDropdown.Item>
              <NavDropdown.Item onClick={() => navigate('/playlist')}>Playlist</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item onClick={() => navigate('/music list')}>
                Others
              </NavDropdown.Item>
            </NavDropdown>
          </Nav>
          <Nav>
            <Nav.Link href="#deets">About</Nav.Link>
            <Nav.Link eventKey={2} href="#memes">
              Log Out
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
        <div>Navigation</div>
 
export default Navigation 