'use client';

import { Container, Row, Col } from 'react-bootstrap';

export default function BottomMenu() {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <Container>
        <Row>
          <Col md={4}>
            <h5>About Us</h5>
            <p>Family-owned since 1985. Quality ingredients, friendly service.</p>
          </Col>
          <Col md={4}>
            <h5>Menu</h5>
            <ul className="list-unstyled">
              <li>Burgers</li>
              <li>Salads</li>
              <li>Drinks</li>
            </ul>
          </Col>
          <Col md={4}>
            <h5>Contact</h5>
            <p>
              123 Main St, Honolulu
              <br />
              Phone: (808) 123-4567
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}
