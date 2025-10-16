import { Navbar, Nav, Container } from 'react-bootstrap';
import { useNavigate } from "react-router-dom";
import './dashboard.css';
import { useState } from 'react';

function NavBar() {
  const navigate = useNavigate();

  return (
    <Navbar bg="body-tertiary" expand="lg">
      <Container fluid>
        <Navbar.Brand onClick={() => navigate('/dashboard')} style={{cursor: 'pointer'}}>
          Gamified DSA
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarNav" />
        <Navbar.Collapse id="navbarNav">
          <Nav className="me-auto">
            <Nav.Link onClick={() => navigate('/dashboard')}>Home</Nav.Link>
            <Nav.Link onClick={() => navigate('/Profile')}>Profile</Nav.Link>
            <Nav.Link onClick={() => navigate('/Instruction')}>Instruction</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavBar;
