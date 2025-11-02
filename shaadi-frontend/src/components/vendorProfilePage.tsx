import React, { useEffect, useState } from 'react';
import Breadcrumbs from './Breadcrumbs';
import { useParams } from 'react-router-dom';
import { Container, Row, Col, Spinner, Alert, Button } from 'react-bootstrap';

interface Vendor {
	_id: string;
	name: string;
	description: string;
	image: string;
	location: string;
	rating: string;
	startingPrice: number;
}

const VendorProfilePage = () => {
	const { category, vendorId } = useParams();
	const [vendor, setVendor] = useState<Vendor | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
	setLoading(true)
	fetch(`/api/vendors/${category}/${vendorId}`)
		.then((res) => {
			console.log("result", res)
			return res.json()
		})
		.then((data) => {
			setVendor(data)
			setLoading(false)
		})
		.catch((err) => {
			console.log(err)
			setError('Failed to load vendor')
			setLoading(false)
		})
	}, [category,vendorId])

	if(loading) return <Spinner animation="border" className="d-block mx-auto my-5" />
	if(error) return <Alert variant="danger">{error}</Alert>
	if(!vendor) return null

	return (
		<Container className="py-5">
		<Breadcrumbs 
    items={[
      { label: 'Home', path: '/'},
      { label: `All Vendors`, path: `/vendors`},
      { label: `${category} vendors`, path: `/vendors/${category}`},
      { label: `${vendor.name}` , path: `/vendors/${category}/${vendor.id}`}
  ]}
  />
			<Row>
				<Col md={6}>
					<img
						src={vendor.image} 
						alt={vendor.name}
						className="img-fluid rounded shadow"
						style={{ width: '100%', height: 'auto' }} 
					/>
				</Col>
				<Col md={6}>
					<h2 className="text-warning mb-3">{vendor.name}</h2>
					<p className="text-muted">
						📍 {vendor.location}
					</p>
					<p className="text-muted">
						<span className="heading-primary">⭐</span> {vendor.rating}
					</p>
					<h5 className="my-3">
						Starting from ₹{vendor.startingPrice}
					</h5>
					<p>{vendor.description}</p>
					<Button variant="warning" className="mt-3">
					Contact Vendor</Button>
				</Col>
			</Row>
		</Container>
	);
};

export default VendorProfilePage;