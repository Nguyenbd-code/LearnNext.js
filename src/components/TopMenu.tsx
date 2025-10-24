'use client';

import { Navbar, Nav, Container } from 'react-bootstrap';
import Link from 'next/link';

export default function TopMenu() {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top">
      <Container>
        <Navbar.Brand as={Link} href="/">Murphy&apos;s Bar &amp; Grill</Navbar.Brand>
        <Navbar.Toggle aria-controls="nav" />
        <Navbar.Collapse id="nav">
          <Nav className="ms-auto">
            <Nav.Link as={Link} href="#home">Home</Nav.Link>
            <Nav.Link as={Link} href="#menu">Menu</Nav.Link>
            <Nav.Link as={Link} href="#about">About</Nav.Link>
            <Nav.Link as={Link} href="#contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
