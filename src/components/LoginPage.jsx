
import React, { useState, useEffect } from 'react';
import {
  Form, Button, Card, Container, InputGroup, Modal, Toast, ToastContainer,
} from 'react-bootstrap';
import { FaUser, FaLock, FaSignInAlt, FaEnvelope, FaKey, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const LoginPage = () => {
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [showPasswordResetFields, setShowPasswordResetFields] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [toast, setToast] = useState({ show: false, message: '', variant: '' });

  const [failedAttempts, setFailedAttempts] = useState(0);
  const [accountLocked, setAccountLocked] = useState(false);
  const [resetLinkSent, setResetLinkSent] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Login | Prime Mind - Your Smart Learning Platform";
  }, []);

  // ✅ Strong Password Validation Function
  const validatePassword = (password) => {
    const minLength = /.{8,}/;
    const uppercase = /[A-Z]/;
    const lowercase = /[a-z]/;
    const number = /[0-9]/;
    const specialChar = /[!@#$%^&*(),.?":{}|<>]/;

    if (!minLength.test(password)) return "Password must be at least 8 characters long.";
    if (!uppercase.test(password)) return "Password must contain at least one uppercase letter.";
    if (!lowercase.test(password)) return "Password must contain at least one lowercase letter.";
    if (!number.test(password)) return "Password must contain at least one number.";
    if (!specialChar.test(password)) return "Password must contain at least one special character.";
    return null;
  };

  // ✅ Dummy Login Flow
  const handleLogin = async (e) => {
    e.preventDefault();

    if (accountLocked) {
      setToast({ show: true, message: "❌ Account locked due to multiple failed attempts!", variant: "danger" });
      return;
    }

    if (email === 'maneeshayenugula10@gmail.com' && password === 'Maneesha@09') {
      const lastLogin = new Date().toLocaleString();
      localStorage.setItem('isAuthenticated', true);
      localStorage.setItem('lastLogin', lastLogin);
      localStorage.setItem('profileName', 'Admin User');
      localStorage.setItem('profileEmail', email);
      setToast({ show: true, message: "✅ Login Successful!", variant: "success" });

      setTimeout(() => {
        navigate('/dashboard');
      }, 1500);
    } else {
      setFailedAttempts(prev => {
        const newCount = prev + 1;
        if (newCount >= 3) {
          setAccountLocked(true);
          setToast({ show: true, message: "❌ Too many failed attempts. Account locked!", variant: "danger" });
        } else {
          setToast({ show: true, message: "❌ Invalid credentials", variant: "danger" });
        }
        return newCount;
      });
    }
  };
//   const handleLogin = (e) => {
//   e.preventDefault();

//   if (accountLocked) {
//     setToast({ show: true, message: "❌ Account locked due to multiple failed attempts!", variant: "danger" });
//     return;
//   }

//   // ✅ Accept any non-empty email & password
//   if (email.trim() !== "" && password.trim() !== "") {
//     const lastLogin = new Date().toLocaleString();
//     localStorage.setItem('isAuthenticated', true);
//     localStorage.setItem('lastLogin', lastLogin);
//     localStorage.setItem('profileName', email.split('@')[0]); // name from email
//     localStorage.setItem('profileEmail', email);

//     setToast({ show: true, message: "✅ Login Successful!", variant: "success" });

//     setTimeout(() => {
//       navigate('/dashboard');
//     }, 1500);
//   } else {
//     setToast({ show: true, message: "❌ Please enter email and password", variant: "danger" });
//   }
// };


  // ✅ Password Reset Flow
  const sendResetLink = () => {
    if (resetEmail === 'maneeshayenugula10@gmail.com') {
      setResetLinkSent(true);
      setToast({ show: true, message: `✅ Password reset link sent to ${resetEmail}`, variant: "success" });
      setTimeout(() => {
        setShowPasswordResetFields(true);
        setResetLinkSent(false);
      }, 2000);
    } else {
      setToast({ show: true, message: "❌ Email not registered", variant: "danger" });
    }
  };

  const resetPassword = () => {
    const validationError = validatePassword(newPassword);
    if (validationError) {
      setToast({ show: true, message: `❌ ${validationError}`, variant: "danger" });
      return;
    }

    if (newPassword !== confirmPassword) {
      setToast({ show: true, message: "❌ Passwords do not match", variant: "danger" });
    } else {
      setPassword(newPassword);
      setToast({ show: true, message: "✅ Password Reset Successful", variant: "success" });
      handleModalClose();
    }
  };

  const handleModalClose = () => {
    setShowResetModal(false);
    setResetEmail('');
    setShowPasswordResetFields(false);
    setNewPassword('');
    setConfirmPassword('');
    setResetLinkSent(false);
  };

  return (
    <div className="login-bg d-flex justify-content-center align-items-center"
      style={{ minHeight: '100vh', backgroundColor: '#e3f2fd' }}>
      <Container className="px-3">
        <Card className="login-card animated-card shadow mx-auto"
          style={{ maxWidth: '400px', width: '100%', borderRadius: '1rem' }}>
          <div className="text-center mb-4 mt-3">
            <img src="/NOVYA LOGO (1).png" alt="NOVYA Logo"
              style={{ width: '80px', height: '80px', borderRadius: '30px' }} />
            <h4 className="mt-2" style={{
              background: 'linear-gradient(90deg, #6D0DAD, #C316A4, #F02D6D, #FF5E52, #FF8547)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 'bold'
            }}>
              Admin Login
            </h4>
          </div>

          <Card.Body>
            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <InputGroup>
                  <InputGroup.Text><FaUser /></InputGroup.Text>
                  <Form.Control type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <InputGroup>
                  <InputGroup.Text><FaLock /></InputGroup.Text>
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <InputGroup.Text
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>

              <Button type="submit" variant="primary" className="w-100">
                Login <FaSignInAlt className="ms-2" />
              </Button>

              <div className="d-flex justify-content-end mt-3">
                <Button variant="link" size="sm" onClick={() => setShowResetModal(true)}>
                  Forgot Password?
                </Button>
              </div>
            </Form>
          </Card.Body>
        </Card>
      </Container>

      {/* ✅ Toast Notifications */}
      <ToastContainer position="top-center" className="p-3">
        <Toast bg={toast.variant} show={toast.show} delay={3000} autohide onClose={() => setToast({ ...toast, show: false })}>
          <Toast.Body className="text-white">{toast.message}</Toast.Body>
        </Toast>
      </ToastContainer>

      {/* ✅ Reset Password Modal */}
      <Modal show={showResetModal} onHide={handleModalClose} centered>
        <Modal.Header closeButton><Modal.Title>Reset Password</Modal.Title></Modal.Header>
        <Modal.Body>
          {!resetLinkSent && !showPasswordResetFields && (
            <>
              <Form.Group>
                <Form.Label>Email Address</Form.Label>
                <InputGroup>
                  <InputGroup.Text><FaEnvelope /></InputGroup.Text>
                  <Form.Control type="email" value={resetEmail} onChange={(e) => setResetEmail(e.target.value)} />
                </InputGroup>
              </Form.Group>
              <Button className="mt-3 w-100" variant="primary" onClick={sendResetLink}>Send Reset Link</Button>
            </>
          )}

          {resetLinkSent && (
            <div className="text-center">
              <p>✅ Reset link sent to your email. Please check your inbox.</p>
            </div>
          )}

          {showPasswordResetFields && (
            <>
              <p className="text-muted">Enter your new password below:</p>
              <Form.Group className="mt-3">
                <Form.Label>New Password</Form.Label>
                <InputGroup>
                  <InputGroup.Text><FaKey /></InputGroup.Text>
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                  />
                  <InputGroup.Text
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>
              <Form.Group className="mt-3">
                <Form.Label>Confirm Password</Form.Label>
                <InputGroup>
                  <InputGroup.Text><FaKey /></InputGroup.Text>
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  <InputGroup.Text
                    style={{ cursor: "pointer" }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </InputGroup.Text>
                </InputGroup>
              </Form.Group>
              <Button className="mt-3 w-100" variant="success" onClick={resetPassword}>Reset Password</Button>
            </>
          )}
        </Modal.Body>
        <Modal.Footer><Button variant="secondary" onClick={handleModalClose}>Close</Button></Modal.Footer>
      </Modal>
    </div>
  );
};

export default LoginPage;