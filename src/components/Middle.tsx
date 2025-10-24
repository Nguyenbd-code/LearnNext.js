'use client';

import { Container } from 'react-bootstrap';

export default function Middle() {
  return (
    <section
      className={
            'd-flex align-items-center justify-content-center text-white text-center '
            + 'position-relative overflow-hidden'
          }
      style={{
        backgroundImage: 'url("/murphys-new-background.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Locks image in place
        height: '80vh',
        minHeight: '500px',
      }}
    >
      {/* Dark overlay */}
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}
      />

      {/* Content */}
      <Container className="position-relative" style={{ zIndex: 1, maxWidth: '600px' }}>
        <h1 className="display-4 fw-bold">Welcome to Murphy&apos;s</h1>
        <p className="lead">Best burgers in Honolulu since 1985</p>
        <button type="button" className="btn btn-primary btn-lg mt-3">
          View Menu
        </button>
      </Container>
    </section>
  );
}
