// src/components/CategorySelection.tsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import banquetImg from '../shared/banquet.jpeg';
import cateringImg from '../shared/catering.jpeg';
import eventPlannerImg from '../shared/eventplanner.jpeg';
import restaurantImg from '../shared/restaurant.jpeg';
import halwaiImg from '../shared/halwai.jpeg';
import tentImg from '../shared/tent.jpeg';
import lawnImg from '../shared/lawn.jpeg';

const CategorySelection = () => {

// const categories = [
//   { name: 'Banquets', image: banquetImg },
//   { name: 'Catering', image: cateringImg },
//   { name: 'Event Planning', image: eventPlannerImg },
//   { name: 'Restaurants', image: restaurantImg },
//   { name: 'Halwais', image: halwaiImg },
//   { name: 'Tent Rentals', image: tentImg },
//   { name: 'Lawns', image: lawnImg }
// ];
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState([true]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/categories')
    .then((res) => {
      if(!res.ok) {
        throw new Error('Network reponse was not ok');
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

  if(loading) return <Spinner animation="border" />;
  if(error) return <Alert variant="danger">{error}</Alert>;



return (
  <Container fluid className="vendor-category-page py-5">
    <h2 className="text-center mb-5 text-warning">Explore Our Vendor Categories</h2>
    <Row className="justify-content-left">
      {categories.map((cat) => (
        <Col key={cat.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
          <Card className="category-card h-100 shadow">
            <Card.Img variant="top" src={cat.image} alt={cat.name} className="category-img" />
            <Card.Body className="d-flex flex-column">
              <Card.Title>{cat.name}</Card.Title>
              <Card.Text>{cat.description}</Card.Text>
              <Button
                variant="warning"
                className="mt-auto"
                onClick={() => navigate(`/vendors/${cat.name.toLowerCase()}`)}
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

export default CategorySelection;



