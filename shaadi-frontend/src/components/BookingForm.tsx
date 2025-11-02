// src/components/BookingForm.tsx
import React, { useState, useEffect } from 'react';
import { Form, Button, Col, Row, Modal } from 'react-bootstrap';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    eventType: '',
    guests: '',
    vendor: '',
    specialRequests: ''
  });

  // const vendors = [
  //   { id: 1, name: "Royal Caterers" },
  //   { id: 2, name: "Mishra Halwai" },
  //   { id: 3, name: "Star Tents & Decor" }
  // ];
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/vendors')
    .then(response => response.json())
    .then(data => setVendors(data))
    .catch(error => console.log('Error fetching vendors: ', error));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Booking submitted!");
    console.log(formData);
  };

  return (
    // <div className="modal-body modalDiv">
      <div className="full-width mt-5">
      <h2 className="text-center mb-4" style={{ color: '#f7b500' }}>Book Your Vendor</h2>
      <Form onSubmit={handleSubmit}>
        <Row className="mb-3">
          <Form.Group as={Col} controlId="formName">
            <Form.Label>Your Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group as={Col} controlId="formEmail">
            <Form.Label>Email Address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Row>
        <Row className="mb-3">
          <Form.Group as={Col} controlId="formPhone">
            <Form.Label>Phone Number</Form.Label>
            <Form.Control
              type="text"
              placeholder="Enter your phone number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </Form.Group>
        </Row>
        <Row className="mb-3">
          <Form.Group as={Col} controlId="formEventDate">
            <Form.Label>Event Date</Form.Label>
            <Form.Control
              type="date"
              name="eventDate"
              value={formData.eventDate}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group as={Col} controlId="formEventType">
            <Form.Label>Event Type</Form.Label>
            <Form.Control
              as="select"
              name="eventType"
              value={formData.eventType}
              onChange={handleChange}
              required
            >
              <option>Wedding</option>
              <option>Party</option>
              <option>Corporate Event</option>
            </Form.Control>
          </Form.Group>
        </Row>
        <Row className="mb-3">
          <Form.Group as={Col} controlId="formGuests">
            <Form.Label>Number of Guests</Form.Label>
            <Form.Control
              type="number"
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              required
            />
          </Form.Group>
          <Form.Group as={Col} controlId="formVendor">
            <Form.Label>Choose Vendor</Form.Label>
            <Form.Control
              as="select"
              name="vendor"
              value={formData.vendor}
              onChange={handleChange}
              required
            >
              <option value="">Select a vendor</option>
              {vendors.map((vendor) => (
                <option key={vendor.id} value={vendor.name}>
                  {vendor.name}
                </option>
              ))}
            </Form.Control>
          </Form.Group>
        </Row>
        <Form.Group className="mb-3" controlId="formSpecialRequests">
          <Form.Label>Special Requests</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
          />
        </Form.Group>
        <Button variant="warning" type="submit" className="w-100">
          Submit Booking
        </Button>
      </Form>
    </div>
    // </div>
    
  );
};

export default BookingForm;
