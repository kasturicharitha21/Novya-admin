
import React, { useState, useEffect } from 'react';
import {
  Navbar,
  Container,
  Button,
  Dropdown,
  Modal,
  Form,
  Offcanvas,
  Spinner,
  Badge
} from 'react-bootstrap';
import {
  FaBell,
  FaEnvelope,
  FaUser,
  FaBars,
  FaTimes,
  FaSignOutAlt,
  FaEdit
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const TopBar = ({ showSidebar, toggleSidebar }) => {
  const navigate = useNavigate();

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [profileName, setProfileName] = useState('');
  const [profileEmail, setProfileEmail] = useState('');

  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [loadingNotifications, setLoadingNotifications] = useState(true);

  // Load profile info from localStorage (set during login)
  useEffect(() => {
    const storedName = localStorage.getItem('profileName') || 'User';
    const storedEmail = localStorage.getItem('profileEmail') || 'user@example.com';
    setProfileName(storedName);
    setProfileEmail(storedEmail);
  }, []);

  const fetchNotifications = async () => {
    try {
      setLoadingNotifications(true);
      const response = await axios.get('https://your-backend-api.com/api/notifications');
      setNotifications(response.data || []);
    } catch (err) {
      console.error('Failed to fetch notifications:', err);
    } finally {
      setLoadingNotifications(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('profileName');
    localStorage.removeItem('profileEmail');
    navigate('/');
  };

  const handleProfileSave = () => {
    localStorage.setItem('profileName', profileName);
    localStorage.setItem('profileEmail', profileEmail);
    setShowProfileModal(false);
  };

  const handleEmailClick = () => {
    window.open('https://mail.google.com', '_blank');
  };

  return (
    <>
      <Navbar
        bg="light"
        variant="light"
        className="top-nav fixed-top px-2"
        expand="lg"
        style={{ zIndex: 1030 }}
      >
        <Container fluid className="d-flex justify-content-between align-items-center">
          {/* Left: Logo + Sidebar Toggle */}
          <div className="d-flex align-items-center">
            <Button variant="link" className="me-2 p-0" onClick={toggleSidebar}>
              {showSidebar ? <FaTimes className="fs-4" /> : <FaBars className="fs-4" />}
            </Button>
            <Navbar.Brand className="fw-bold d-flex align-items-center">
              <img
                src="/NOVYA LOGO (1).png"
                alt="NOVYA Logo"
                style={{ width: '60px', height: '60px', marginRight: '10px', borderRadius: '5px' }}
              />
              <span
                className="d-none d-sm-inline fw-bold"
                style={{
                  fontSize: '1.8rem',
                  background: 'linear-gradient(90deg, #6D0DAD, #C316A4, #F02D6D, #FF5E52, #FF8547)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                NOVYA
              </span>
            </Navbar.Brand>
          </div>

          {/* Right: Actions */}
          <div className="d-flex align-items-center gap-3">
            {/* 🔔 Notifications */}
            <Button
              variant="link"
              className="position-relative p-0"
              onClick={() => setShowNotifications(true)}
              aria-label="Notifications"
            >
              <FaBell className="fs-5" />
              {notifications.length > 0 && (
                <Badge pill bg="danger" className="position-absolute top-0 start-100 translate-middle">
                  {notifications.length}
                </Badge>
              )}
            </Button>

            {/* 📧 Mail */}
            <Button variant="link" className="p-0" onClick={handleEmailClick} aria-label="Mail">
              <FaEnvelope className="fs-5" />
            </Button>

            {/* Profile Info */}
            <div className="d-none d-md-flex flex-column text-end me-2">
              <div className="fw-bold">{profileName}</div>
              <small className="text-muted">{profileEmail}</small>
            </div>

            {/* Dropdown */}
            <Dropdown align="end">
              <Dropdown.Toggle variant="link" className="p-0">
                <FaUser className="fs-5" />
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item onClick={() => setShowProfileModal(true)}>
                  <FaEdit className="me-2" />
                  View/Edit Profile
                </Dropdown.Item>
                <Dropdown.Divider />
                <Dropdown.Item onClick={handleLogout}>
                  <FaSignOutAlt className="me-2" />
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Container>
      </Navbar>

      {/* 🔐 Edit Profile Modal */}
      <Modal show={showProfileModal} onHide={() => setShowProfileModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Edit Profile</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                type="text"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                placeholder="Enter your name"
              />
            </Form.Group>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={profileEmail}
                onChange={(e) => setProfileEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowProfileModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleProfileSave}>Save Changes</Button>
        </Modal.Footer>
      </Modal>

      {/* 🛎️ Notification Drawer */}
      <Offcanvas show={showNotifications} onHide={() => setShowNotifications(false)} placement="end">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title>🔔 Notifications</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body>
          {loadingNotifications ? (
            <div className="text-center">
              <Spinner animation="border" />
            </div>
          ) : notifications.length === 0 ? (
            <div className="text-muted">No new notifications.</div>
          ) : (
            <ul className="list-unstyled">
              {notifications.map((note, idx) => (
                <li key={idx} className="mb-2">• {note.message}</li>
              ))}
            </ul>
          )}
        </Offcanvas.Body>
      </Offcanvas>
    </>
  );
};

export default TopBar;

