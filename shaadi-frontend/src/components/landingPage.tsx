// src/components/LandingPage.tsx
import React from 'react';
import { Container, Row, Col, Button, Card } from 'react-bootstrap';

const LandingPage: React.FC = () => {
  return (
    <div style={{ backgroundColor: '#fffbe6', minHeight: '100vh' }}>
      {/* Top Bar */}
    <div style={{backgroundImage: 'url("/shared/banquet.jpeg")',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    color: 'white',}}>
      {/*<Container fluid className="py-3 border-bottom bg-white">
        <Row className="align-items-center px-4">
          <Col>
            <h3 style={{ color: '#f7b500', fontWeight: 'bold' }}>
              ShaadiFoods
            </h3>
          </Col>
          <Col className="text-end">
            <Button variant="outline-warning" className="me-2">
              Login
            </Button>
            <Button variant="warning">Register</Button>
          </Col>
        </Row>
      </Container>*/}

      {/* Hero Section */}
      <Container
        fluid
        className="text-center py-5"
        style={{  }}
      >
        <h1 className="heading-white" style={{ fontSize: '3rem' }}>
          Make Your Shaadi Delicious
        </h1>
        <p className="lead heading-white">
          Find top-rated Catering, Halwai & Tent Services in Lucknow
        </p>
        <div className="mt-4">
          <Button variant="warning" className="me-3 px-4">
            Explore Vendors
          </Button>
          <Button variant="outline-dark" className="px-4">
            Become a Vendor
          </Button>
        </div>
      </Container>

      {/* Services */}
      <Container className="py-5">
        <Row className="text-center g-4">
          <Col md={4}>
            <Card className="h-100 shadow border-0">
              <Card.Body>
                <Card.Title className="fs-4" onClick={() => navigate('/vendors?category=Catering')} style={{ color: '#f7b500' }}>
                  🍛 Catering
                </Card.Title>
                <Card.Text>
                  Book the best wedding caterers with amazing menus.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow border-0">
              <Card.Body>
                <Card.Title className="fs-4" onClick={() => navigate('/vendors?category=Halwai')} style={{ color: '#f7b500' }}>
                  🍬 Halwai
                </Card.Title>
                <Card.Text>
                  Pure desi sweets & halwai options for all rituals.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 shadow border-0">
              <Card.Body>
                <Card.Title className="fs-4" onClick={() => navigate('/vendors?category=Tent')} style={{ color: '#f7b500' }}>
                  🎪 Tent Services
                </Card.Title>
                <Card.Text>
                  Colorful tents, decor & stage setup from top vendors.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Why Choose Us */}
      <Container className="py-4">
        <h2 className="text-center mb-4" style={{ color: '#f7b500' }}>
          Why ShaadiFoods?
        </h2>
        <Row className="text-center text-muted">
          <Col md={4}>
            <p>✅ Verified & Trusted Vendors</p>
          </Col>
          <Col md={4}>
            <p>✅ Transparent Pricing</p>
          </Col>
          <Col md={4}>
            <p>✅ 24/7 Customer Support</p>
          </Col>
        </Row>
      </Container>
      </div>

      {/* Footer */}
      <Container
        fluid
        className="text-center py-3 bg-white border-top text-muted"
      >
        <p>📞 Contact Us: 91-7355059566 | 📧 shaadifoods@gmail.com</p>
        <p>Follow us on Instagram | Facebook | WhatsApp</p>
      </Container>
    </div>
  );
};

export default LandingPage;
