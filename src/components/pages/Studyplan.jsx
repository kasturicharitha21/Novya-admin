

import React, { useState, useEffect } from 'react';
import {
  Card,
  Table,
  Button,
  Modal,
  Form,
  Badge,
  Navbar,
  Nav,
  Container,
  Row,
  Col,
  Accordion,
  Tabs,
  Tab
} from 'react-bootstrap';

const StudyPlanner = () => {
  const [data, setData] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('studyData')) || [];
    } catch {
      return [];
    }
  });

  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('studentData')) || [];
    } catch {
      return [];
    }
  });

  const [showStudentModal, setShowStudentModal] = useState(false);
  const [activeTab, setActiveTab] = useState('students');

  const [studentForm, setStudentForm] = useState({
    name: '',
    classLevel: '',
    email: '',
    loginStatus: false,
    currentLesson: 1,
    progress: 0
  });

  const [editStudentIndex, setEditStudentIndex] = useState(null);
  const [navExpanded, setNavExpanded] = useState(false);

  useEffect(() => {
    localStorage.setItem('studentData', JSON.stringify(students));
  }, [students]);

  const handleStudentSave = () => {
    if (!studentForm.name || !studentForm.classLevel) {
      alert('Please fill in at least Name and Class fields');
      return;
    }

    if (editStudentIndex !== null) {
      const updated = [...students];
      updated[editStudentIndex] = studentForm;
      setStudents(updated);
    } else {
      setStudents([
        ...students,
        {
          ...studentForm,
          id: Date.now(),
          joinDate: new Date().toLocaleDateString()
        }
      ]);
    }
    resetStudentForm();
  };

  const resetStudentForm = () => {
    setStudentForm({
      name: '',
      classLevel: '',
      email: '',
      loginStatus: false,
      currentLesson: 1,
      progress: 0
    });
    setEditStudentIndex(null);
    setShowStudentModal(false);
  };

  const handleEditStudent = (index) => {
    setStudentForm(students[index]);
    setEditStudentIndex(index);
    setShowStudentModal(true);
  };

  const handleDeleteStudent = (index) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      const updated = [...students];
      updated.splice(index, 1);
      setStudents(updated);
    }
  };

  const toggleLoginStatus = (index) => {
    const updated = [...students];
    updated[index].loginStatus = !updated[index].loginStatus;
    setStudents(updated);
  };

  // Calculate statistics
  const loggedInStudents = students.filter((student) => student.loginStatus).length;
  const classDistribution = students.reduce((acc, student) => {
    acc[student.classLevel] = (acc[student.classLevel] || 0) + 1;
    return acc;
  }, {});

  const lessonDistribution = students.reduce((acc, student) => {
    acc[student.currentLesson] = (acc[student.currentLesson] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="p-3" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Navigation */}
      <Navbar
        expand="lg"
        style={{
          background: 'linear-gradient(135deg, #2D5D7B 0%, #79B3D7 100%)',
          marginBottom: '20px',
          borderRadius: '8px'
        }}
        expanded={navExpanded}
      >
        <Container fluid>
          <Navbar.Brand style={{ color: 'white', fontWeight: 'bold' }}>
            Study Planner & Student Tracker
          </Navbar.Brand>
          <Navbar.Toggle
            aria-controls="basic-navbar-nav"
            style={{ borderColor: 'white' }}
            onClick={() => setNavExpanded(!navExpanded)}
          >
            <span style={{ color: 'white' }}>☰</span>
          </Navbar.Toggle>
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="me-auto">
              <Nav.Link
                style={{ color: 'white' }}
                onClick={() => {
                  setActiveTab('students');
                  setNavExpanded(false);
                }}
              >
                Students
              </Nav.Link>
              <Nav.Link
                style={{ color: 'white' }}
                onClick={() => {
                  setShowStudentModal(true);
                  setNavExpanded(false);
                }}
              >
                
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-3">
        <Tab eventKey="students" title={`Students (${students.length})`}>
        

          <Row className="mb-3">
            <Col>
              <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Student Overview</h5>
                  <Badge bg="info">{loggedInStudents} currently online</Badge>
                </Card.Header>
                <Card.Body>
                  <Row>
                    <Col md={6}>
                      <h6>Class Distribution</h6>
                      {Object.keys(classDistribution).length > 0 ? (
                        <ul className="list-group">
                          {Object.entries(classDistribution).map(
                            ([classLevel, count]) => (
                              <li
                                key={classLevel}
                                className="list-group-item d-flex justify-content-between align-items-center"
                              >
                                {classLevel}
                                <Badge bg="primary" pill>
                                  {count}
                                </Badge>
                              </li>
                            )
                          )}
                        </ul>
                      ) : (
                        <p className="text-muted">No students added yet</p>
                      )}
                    </Col>
                    <Col md={6}>
                      <h6>Lesson Progress</h6>
                      {Object.keys(lessonDistribution).length > 0 ? (
                        <ul className="list-group">
                          {Object.entries(lessonDistribution).map(([lesson, count]) => (
                            <li
                              key={lesson}
                              className="list-group-item d-flex justify-content-between align-items-center"
                            >
                              Lesson {lesson}
                              <Badge bg="info" pill>
                                {count}
                              </Badge>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-muted">No progress data available</p>
                      )}
                    </Col>
                  </Row>
                </Card.Body>
              </Card>
            </Col>
          </Row>

          <Row>
            <Col>
              <Card>
                <Card.Header className="d-flex justify-content-between align-items-center">
                  <h4 className="mb-0">Student List</h4>
                  <Badge bg="secondary">{students.length} students</Badge>
                </Card.Header>
                <Card.Body>
                  <Table bordered responsive hover>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Class</th>
                        <th>Email</th>
                        <th>Status</th>
                        <th>Current Lesson</th>
                        <th>Progress</th>
                        <th>Join Date</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student, idx) => (
                        <tr key={idx}>
                          <td className="fw-semibold">{student.name}</td>
                          <td>{student.classLevel}</td>
                          <td>{student.email || '—'}</td>
                          <td>
                            <Badge bg={student.loginStatus ? 'success' : 'secondary'}>
                              {student.loginStatus ? 'Online' : 'Offline'}
                            </Badge>
                          </td>
                          <td>Lesson {student.currentLesson}</td>
                          <td>
                            <div className="d-flex align-items-center">
                              <div
                                className="progress flex-grow-1 me-2"
                                style={{ height: '8px' }}
                              >
                                <div
                                  className="progress-bar bg-success"
                                  style={{ width: `${student.progress}%` }}
                                ></div>
                              </div>
                              <span>{student.progress}%</span>
                            </div>
                          </td>
                          <td>{student.joinDate}</td>
                          <td>
                            <div className="d-flex gap-1">
                              <Button
                                size="sm"
                                variant={student.loginStatus ? 'warning' : 'success'}
                                onClick={() => toggleLoginStatus(idx)}
                              >
                                {student.loginStatus ? 'Logout' : 'Login'}
                              </Button>
                              <Button size="sm" onClick={() => handleEditStudent(idx)}>
                                Edit
                              </Button>
                              <Button
                                size="sm"
                                variant="danger"
                                onClick={() => handleDeleteStudent(idx)}
                              >
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {students.length === 0 && (
                        <tr>
                          <td colSpan="8" className="text-center py-4 text-muted">
                            No students added yet. Click "Add New Student" to get started.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </Table>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Tab>
      </Tabs>

      {/* Add/Edit Student Modal */}
      <Modal show={showStudentModal} onHide={resetStudentForm}>
        <Modal.Header closeButton>
          <Modal.Title>{editStudentIndex !== null ? 'Edit Student' : 'Add New Student'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Name *</Form.Label>
                  <Form.Control
                    type="text"
                    value={studentForm.name}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, name: e.target.value })
                    }
                    placeholder="Student name"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Class Level *</Form.Label>
                  <Form.Control
                    type="text"
                    value={studentForm.classLevel}
                    onChange={(e) =>
                      setStudentForm({ ...studentForm, classLevel: e.target.value })
                    }
                    placeholder="e.g., Grade 10, Class A"
                    required
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                value={studentForm.email}
                onChange={(e) =>
                  setStudentForm({ ...studentForm, email: e.target.value })
                }
                placeholder="student@example.com"
              />
            </Form.Group>

            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Current Lesson</Form.Label>
                  <Form.Control
                    type="number"
                    min={1}
                    value={studentForm.currentLesson}
                    onChange={(e) =>
                      setStudentForm({
                        ...studentForm,
                        currentLesson: parseInt(e.target.value) || 1
                      })
                    }
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Progress (%)</Form.Label>
                  <Form.Control
                    type="number"
                    min={0}
                    max={100}
                    value={studentForm.progress}
                    onChange={(e) =>
                      setStudentForm({
                        ...studentForm,
                        progress: parseInt(e.target.value) || 0
                      })
                    }
                  />
                </Form.Group>
              </Col>
            </Row>

            <Form.Check
              type="checkbox"
              label="Logged in"
              checked={studentForm.loginStatus}
              onChange={(e) =>
                setStudentForm({ ...studentForm, loginStatus: e.target.checked })
              }
              className="mb-3"
            />
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={resetStudentForm}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleStudentSave}>
            {editStudentIndex !== null ? 'Update' : 'Save'}
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default StudyPlanner;







