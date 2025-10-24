// src/components/Middle.tsx
import { Container, Row, Col, Image } from 'react-bootstrap';

export default function Middle() {
  return (
    <section className="position-relative" style={{ height: '500px' }}> {/* Full-width photo bg */}
      <Image src="/hero-photo.jpg" alt="" fluid style={{ height: '100%', objectFit: 'cover' }} /> {/* Add your photo to public/ */}
      <div className="hero-overlay bg-dark bg-opacity-50">
        <Container>
          <Row className="justify-content-center">
            <Col style={{ maxWidth: '500px' }}> {/* Fixed size tip */}
              <h1 className="display-4 fw-bold text-white">Welcome to Murphy's</h1>
              <p className="lead text-white">Best burgers in town. Join us tonight!</p>
              <button className="btn btn-primary btn-lg">Reserve Now</button>
            </Col>
          </Row>
        </Container>
      </div>
    </section>
  );
}