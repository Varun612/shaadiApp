// src/components/vendorListingPage.tsx
import React, { useEffect, useState } from 'react';
import Breadcrumbs from './Breadcrumbs';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import './vendorListingPage.css';




const VendorListingPage: React.FC = () => {


  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate()

  useEffect(() => {
    fetch('/api/categories')
    .then((res) => {
      if(!res.ok) {
        throw new Error('Network response was not ok');
      }
      return res.json();
    })
    .then((data) => {
      setCategories(data);
      setLoading(false);
    })
    .catch((err) => {
      console.log('Error fetching categories:', err);
      setError('Failed to load categories');
      setLoading(false);
    });
  }, []);


  if (loading) return <Spinner animation="border" />;
  if (error) return <Alert variant="danger">{error}</Alert>;

return (
  <Container fluid className="vendor-category-page px-5 py-2 bg-light">
  <Breadcrumbs 
    items={[
      { label: 'Home', path: '/'},
      { label: `All Vendors`, path: `/vendors`},
  ]}
  />
  
    <h2 className="text-center mb-5 text-warning">Explore Our Vendor Categories</h2>
    <Row className="justify-content-left">
      {categories.map((cat) => (
        <Col key={cat.id} xs={12} sm={6} md={4} lg={4} className="mb-4">
          <Card className="category-card h-100 shadow"
            style={{ cursor: 'pointer' }}
            onClick={() => navigate(`/vendors/${cat.category.toLowerCase()}`)}
            >
            <Card.Img variant="top" src={cat.image} alt={cat.name} className="category-img" />
            <Card.Body className="d-flex flex-column">
              <Card.Title>{cat.name}</Card.Title>
              <Card.Text>{cat.description}</Card.Text>
              <Button
                variant="warning"
                className="mt-auto"
                onClick={(e) => {e.stopPropagation();
                  navigate(`/vendors/${cat.category.toLowerCase()}`)
                }}
              >
                View Vendors
              </Button>
            </Card.Body>
          </Card>
        </Col>
      ))}
    </Row>
  </Container>
);
};


export default VendorListingPage;



