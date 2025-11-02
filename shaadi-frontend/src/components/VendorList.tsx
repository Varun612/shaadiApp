// src/components/VendorList.tsx
import React, { useEffect, useState } from 'react';
import Breadcrumbs from './Breadcrumbs';
import { useParams, Link } from 'react-router-dom';
import { Card, Row, Col, Container, Button, Spinner, Alert } from 'react-bootstrap';
import './VendorList.css';

interface Vendor {
  _id: string;
  name: string;
  description: string;
  image: string;
  location: string;
  rating: number;
  startingPrice: number;
}

const VendorList = () => {
  const { category } = useParams();
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/vendors/category/${category}`)
      .then((res) => {
        if(!res.ok) {
          throw new Error('Failed to fetch vendors');
        }
        return res.json()
      })
      .then((data) => {
        setVendors(data)
        setLoading(false)
      })
      .catch((err) => {
        console.log(err)
        setError('Failed to load vendors')
        setLoading(false)
      })  
  }, [category]);
  if (loading) return <Spinner animation="border" className="d-block mx-auto my-5" />;
  if (error) return <Alert variant="danger">{error}</Alert>;


  return (
    <Container>
    <Breadcrumbs 
    items={[
      { label: 'Home', path: '/'},
      { label: `All Vendors`, path: `/vendors`},
      { label: `${category} vendors`, path: `/vendors/${category}`},
  ]}
  />
      <h2 className="my-4 text-capitalize text-warning">{category} Vendors</h2>
      <Row>
        {vendors.map((vendor) => (
          <Col key={vendor._id} xs={12} sm={6} md={4} lg={4} className="mb-4">
          <Link to={`/vendors/${category}/${vendor.id}`} className="text-decoration-none text-dark cardDiv">
            <Card className="h-100 border-0 p-2">
              <Card.Img variant="top" src={vendor.image} alt={vendor.name} style={{ height: '200px', objectFit: 'cover' }}
              />
              <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between">
                  <Card.Title className="text-warning fs-5">{vendor.name}</Card.Title>
                  <Card.Text><span className="heading-primary">⭐</span> {vendor.rating}</Card.Text>
                 </div> 
                <Card.Text>
                📍
                 {vendor.location}</Card.Text>
                <Card.Text className="text-muted small mb-3">
                  ₹{vendor.startingPrice} Onwards
                </Card.Text>
              </Card.Body>
            </Card>
          </Link>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default VendorList;
