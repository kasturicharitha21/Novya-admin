

import React, { useState, useEffect } from 'react';
import { Card, Table, Button, Modal, Form, Badge } from 'react-bootstrap';

const StudyPlanner = () => {
  const [data, setData] = useState(() => JSON.parse(localStorage.getItem('studyData')) || []);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    type: '',
    title: '',
    description: '',
    file: '',
    answerKey: '',
    scoreCriteria: '',
    performance: 0
  });
  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    localStorage.setItem('studyData', JSON.stringify(data));
  }, [data]);

  const handleSave = () => {
    if (editIndex !== null) {
      const updated = [...data];
      updated[editIndex] = formData;
      setData(updated);
    } else {
      setData([...data, formData]);
    }
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      type: '',
      title: '',
      description: '',
      file: '',
      answerKey: '',
      scoreCriteria: '',
      performance: 0
    });
    setEditIndex(null);
    setShowModal(false);
  };

  const handleEdit = (index) => {
    setFormData(data[index]);
    setEditIndex(index);
    setShowModal(true);
  };

  const handleDelete = (index) => {
    const updated = [...data];
    updated.splice(index, 1);
    setData(updated);
  };

  const generateCertificate = (performance) => {
    return performance >= 70 ? '✅ Eligible for Certificate' : '❌ Not Eligible';
  };

  return (
    <div className="p-4">
      <Card>
        <Card.Header>
          <h4 className="mb-0">📘 Study Planner</h4>
          <Button variant="primary" className="mt-2" onClick={() => setShowModal(true)}>Add New</Button>
        </Card.Header>
        <Card.Body>
          <Table bordered responsive>
            <thead>
              <tr>
                <th>Type</th>
                <th>Title</th>
                <th>Description</th>
                <th>File/Link</th>
                <th>Answer Key</th>
                <th>Criteria</th>
                <th>Performance</th>
                <th>Certificate</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, idx) => (
                <tr key={idx}>
                  <td><Badge bg="info">{item.type}</Badge></td>
                  <td>{item.title}</td>
                  <td>{item.description}</td>
                  <td>{item.file}</td>
                  <td>{item.answerKey}</td>
                  <td>{item.scoreCriteria}</td>
                  <td>{item.performance}%</td>
                  <td>{generateCertificate(item.performance)}</td>
                  <td>
                    <Button size="sm" onClick={() => handleEdit(idx)}>Edit</Button>{' '}
                    <Button size="sm" variant="danger" onClick={() => handleDelete(idx)}>Delete</Button>
                  </td>
                </tr>
              ))}
              {data.length === 0 && (
                <tr>
                  <td colSpan="9" className="text-center">No data added yet.</td>
                </tr>
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      <Modal show={showModal} onHide={resetForm} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>{editIndex !== null ? 'Edit Entry' : 'Add New Entry'}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-2">
              <Form.Label>Type</Form.Label>
              <Form.Select value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })}>
                <option value=''>Select</option>
                <option value='Lesson Note'>Lesson Note</option>
                <option value='Video Lesson'>Video Lesson</option>
                <option value='Practice Quiz'>Practice Quiz</option>
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Title</Form.Label>
              <Form.Control type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Description</Form.Label>
              <Form.Control as="textarea" rows={2} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>File / Link</Form.Label>
              <Form.Control type="text" value={formData.file} onChange={(e) => setFormData({ ...formData, file: e.target.value })} />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Answer Key</Form.Label>
              <Form.Control type="text" value={formData.answerKey} onChange={(e) => setFormData({ ...formData, answerKey: e.target.value })} />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Scoring Criteria</Form.Label>
              <Form.Control type="text" value={formData.scoreCriteria} onChange={(e) => setFormData({ ...formData, scoreCriteria: e.target.value })} />
            </Form.Group>

            <Form.Group className="mb-2">
              <Form.Label>Student Performance (%)</Form.Label>
              <Form.Control type="number" min={0} max={100} value={formData.performance} onChange={(e) => setFormData({ ...formData, performance: e.target.value })} />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={resetForm}>Cancel</Button>
          <Button variant="success" onClick={handleSave}>Save</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default StudyPlanner;