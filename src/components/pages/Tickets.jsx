
import React, { useState, useEffect } from 'react';
import { Card, Table, Badge, Button, Form, Modal, Alert } from 'react-bootstrap';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { v4 as uuidv4 } from 'uuid';

const Tickets = () => {
  const [tickets, setTickets] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [editModal, setEditModal] = useState(false);
  const [newTicket, setNewTicket] = useState({ user: '', type: '', priority: '', assignedTo: '' });
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: '', variant: '' });

  useEffect(() => {
    const data = localStorage.getItem('tickets');
    if (data) setTickets(JSON.parse(data));
  }, []);

  const saveTickets = (data) => {
    setTickets(data);
    localStorage.setItem('tickets', JSON.stringify(data));
  };

  // 🔹 Create Ticket
  const handleCreate = () => {
    const ticket = {
      id: uuidv4(),
      user: newTicket.user,
      type: newTicket.type,
      priority: newTicket.priority,
      status: 'Open',
      assignedTo: newTicket.assignedTo || 'Unassigned',
      slaDeadline: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(), // 48 hrs SLA
      createdAt: new Date().toISOString(),
      history: [{ message: 'Ticket created', timestamp: new Date().toISOString() }],
    };

    const updated = [...tickets, ticket];
    saveTickets(updated);
    setNewTicket({ user: '', type: '', priority: '', assignedTo: '' });
    setAlert({ show: true, message: '✅ Ticket created successfully', variant: 'success' });
  };

  // 🔹 Edit Ticket
  const handleEdit = (ticket) => {
    setSelectedTicket({ ...ticket });
    setEditModal(true);
  };

  const handleSave = () => {
    const now = new Date().toISOString();
    let updatedTickets;

    const updatedTicket = {
      ...selectedTicket,
      history: [...(selectedTicket.history || []), { message: 'Ticket updated', timestamp: now }],
    };

    // If resolved → close + notify
    if (updatedTicket.status.toLowerCase() === 'resolved') {
      updatedTickets = tickets.map((t) =>
        t.id === updatedTicket.id ? { ...updatedTicket, history: [...updatedTicket.history, { message: 'Resolution email sent to user', timestamp: now }] } : t
      );
      setAlert({ show: true, message: `📧 Email sent: Ticket #${updatedTicket.id} resolved`, variant: 'info' });
    } else {
      updatedTickets = tickets.map((t) => (t.id === updatedTicket.id ? updatedTicket : t));
      setAlert({ show: true, message: '✅ Ticket updated successfully', variant: 'success' });
    }

    saveTickets(updatedTickets);
    setEditModal(false);
  };

  // 🔹 Escalate
  const handleEscalate = () => {
    const updated = tickets.map((t) =>
      t.id === selectedTicket.id
        ? {
            ...selectedTicket,
            history: [...selectedTicket.history, { message: 'Ticket escalated', timestamp: new Date().toISOString() }],
          }
        : t
    );
    saveTickets(updated);
    setEditModal(false);
    setAlert({ show: true, message: '⚠️ Ticket escalated', variant: 'warning' });
  };

  // 🔹 Export to PDF
  const handleExportPDF = () => {
    const doc = new jsPDF();
    doc.text('Tickets Report', 14, 10);
    autoTable(doc, {
      head: [['ID', 'User', 'Status', 'Type', 'Priority', 'Assigned To', 'SLA Deadline']],
      body: tickets.map((t) => [
        t.id,
        t.user,
        t.status,
        t.type,
        t.priority,
        t.assignedTo,
        new Date(t.slaDeadline).toLocaleString(),
      ]),
    });
    doc.save('tickets.pdf');
  };

  // 🔹 SLA Status Color
  const getSlaBadge = (slaDeadline) => {
    const now = new Date();
    const deadline = new Date(slaDeadline);
    const diffHours = (deadline - now) / (1000 * 60 * 60);

    if (diffHours < 0) return <Badge bg="danger">❌ Expired</Badge>;
    if (diffHours < 12) return <Badge bg="warning">⏳ Nearing</Badge>;
    return <Badge bg="success">✅ On Track</Badge>;
  };

  // 🔹 Filtering
  const filteredTickets = tickets.filter(
    (ticket) =>
      ticket.user?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.status?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '2rem', backgroundColor: '#ffffff', minHeight: '100vh' }}>
      <Card className="mb-3">
        <Card.Body>
          <h4>🎟️ Support Tickets</h4>
          <Form.Control
            type="text"
            placeholder="Search by user, type or status"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Card.Body>
      </Card>

      {alert.show && <Alert variant={alert.variant}>{alert.message}</Alert>}

      {/* New Ticket Form */}
      <Card className="mb-3">
        <Card.Body>
          <h5>Create New Ticket</h5>
          <Form>
            <Form.Control className="mb-2" placeholder="User Name" value={newTicket.user} onChange={(e) => setNewTicket({ ...newTicket, user: e.target.value })} />
            <Form.Control className="mb-2" placeholder="Type (Bug, Feature Request...)" value={newTicket.type} onChange={(e) => setNewTicket({ ...newTicket, type: e.target.value })} />
            <Form.Control className="mb-2" placeholder="Priority (High, Medium, Low)" value={newTicket.priority} onChange={(e) => setNewTicket({ ...newTicket, priority: e.target.value })} />
            <Form.Control className="mb-2" placeholder="Assign To (Agent Name)" value={newTicket.assignedTo} onChange={(e) => setNewTicket({ ...newTicket, assignedTo: e.target.value })} />
            <Button variant="success" onClick={handleCreate}>Create Ticket</Button>
          </Form>
        </Card.Body>
      </Card>

      {/* Tickets Table */}
      <Card>
        <Card.Body>
          <Button variant="danger" onClick={handleExportPDF} className="mb-3">Export PDF</Button>
          <Table bordered hover responsive>
            <thead>
              <tr>
                <th>ID</th>
                <th>User</th>
                <th>Status</th>
                <th>Type</th>
                <th>Priority</th>
                <th>Assigned</th>
                <th>SLA</th>
                <th>History</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td>{ticket.id}</td>
                  <td>{ticket.user}</td>
                  <td><Badge bg="info">{ticket.status}</Badge></td>
                  <td>{ticket.type}</td>
                  <td>{ticket.priority}</td>
                  <td>{ticket.assignedTo}</td>
                  <td>{getSlaBadge(ticket.slaDeadline)}</td>
                  <td>
                    {ticket.history?.map((h, i) => (
                      <div key={i}><small>📌 {h.message} - {new Date(h.timestamp).toLocaleString()}</small></div>
                    ))}
                  </td>
                  <td>
                    <Button size="sm" variant="warning" onClick={() => handleEdit(ticket)}>Edit</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* Edit Modal */}
      <Modal show={editModal} onHide={() => setEditModal(false)}>
        <Modal.Header closeButton><Modal.Title>Edit Ticket</Modal.Title></Modal.Header>
        <Modal.Body>
          {selectedTicket && (
            <Form>
              <Form.Group className="mb-3">
                <Form.Label>Status</Form.Label>
                <Form.Select value={selectedTicket.status} onChange={(e) => setSelectedTicket({ ...selectedTicket, status: e.target.value })}>
                  <option>Open</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Priority</Form.Label>
                <Form.Select value={selectedTicket.priority} onChange={(e) => setSelectedTicket({ ...selectedTicket, priority: e.target.value })}>
                  <option>High</option>
                  <option>Medium</option>
                  <option>Low</option>
                </Form.Select>
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Label>Assign To</Form.Label>
                <Form.Control value={selectedTicket.assignedTo} onChange={(e) => setSelectedTicket({ ...selectedTicket, assignedTo: e.target.value })} />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setEditModal(false)}>Cancel</Button>
          <Button variant="danger" onClick={handleEscalate}>Escalate</Button>
          <Button variant="primary" onClick={handleSave}>Save Changes</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Tickets;
