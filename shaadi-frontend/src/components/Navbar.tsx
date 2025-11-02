// src/components/Navbar.tsx
import React, {useState} from "react";
import { Navbar, Nav, Container, Button, Modal, NavDropdown, } from "react-bootstrap";
import { FaUserCircle } from 'react-icons/fa'// for the user icon
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Adjust path as needed

const AppNavbar = () => {
  const { token, logout, user, loading } = useAuth();
  // console.log("Navbar token:", token);
  // console.log("Navbar user:", user);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

//Function to handle modal visibility
  const handleShowModal = () => setShowModal(true);
  const handleCloseModal = () => setShowModal(false);
  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  const getInitials = (name: string) => {
    return name?.charAt(0)?.toUpperCase() || "U";
  };
  if(loading) {
    return null //or a loading spinner
  }
  // console.log("Navbar token after loading:", token);
// console.log("Navbar user after loading:", user);

  return (
  <>
    <Navbar bg="warning" variant="light" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-bold">
          ShaadiFoods
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/vendors">
              Vendors
            </Nav.Link>
            <Nav.Link as={Link} to="/booking">
              Book Now
            </Nav.Link>
            {token && (
              <Nav.Link as={Link} to="/dashboard">
                Dashboard
              </Nav.Link>
            )}
          </Nav>

          {/* Conditional rendering based on token (logged-in or not) */}
          {token && user ? (
            <>
            <Nav className="align-items-center">
              <div onClick={handleShowModal} 
              style={{backgroundColor: "#6c757d", // Bootstrap secondary
          color: "white",
          width: "40px",
          height: "40px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: "bold",
          cursor: "pointer",
          marginRight: "1rem",
          // position: "absolute",
          // right: "0",
        }}
          title={user?.name}
          >
          <FaUserCircle size={24} />  
        </div>
        </Nav>

             {/* Modal for user options */}
    <Modal show={showModal} onHide={handleCloseModal} centered>
      <Modal.Header closeButton>
        <Modal.Title>User Options</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Nav className="flex-column text-center">
          <Nav.Link as={Link} to="/dashboard" onClick={handleCloseModal}>
            Dashboard
          </Nav.Link>
          <Nav.Link as={Link} to="/profile" onClick={handleCloseModal}>
            Profile
          </Nav.Link>
          <Nav.Link as={Link} to="/bookings" onClick={handleCloseModal}>
            Bookings
          </Nav.Link>
          <Button variant="danger" className="mt-3" onClick={handleLogout}>
              Logout
            </Button>
        </Nav>
      </Modal.Body>
    </Modal>
    </>
          ) : (
            <Nav>
              <Button as={Link} to="/login" variant="dark">
                Login
              </Button>
              {/*<Button as={Link} to="/signup" variant="dark" size="sm">
                Sign Up
              </Button>*/}
            </Nav>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
</>
   
  );
};

export default AppNavbar;
