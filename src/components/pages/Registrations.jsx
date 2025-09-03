import React, { useState, useEffect } from "react";
import {
  Card,
  Table,
  Button,
  Form,
  Modal,
  Badge,
  Row,
  Col,
} from "react-bootstrap";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import "jspdf-autotable";

const Registrations = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [fadeIn, setFadeIn] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    setTimeout(() => setFadeIn(true), 100);

    // Sample users (only Student & Parent)
    setUsers([
      {
        regId: "R001",
        firstName: "John",
        lastName: "Doe",
        phone: "9876543210",
        email: "john@example.com",
        username: "johndoe",
        password: "••••••",
        role: "Student",
        status: "Pending",
        locked: false,
        createdAt: new Date().toISOString(),
      },
      {
        regId: "R002",
        firstName: "Alice",
        lastName: "Smith",
        phone: "8765432109",
        email: "alice@example.com",
        username: "alice123",
        password: "••••••",
        role: "Parent",
        status: "Approved",
        locked: false,
        createdAt: new Date(
          new Date().setDate(new Date().getDate() - 20)
        ).toISOString(),
      },
    ]);
  }, []);

  const filteredUsers = users.filter((user) =>
    Object.values(user).some((val) =>
      val.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // New registrations (last 30 days)
  const newRegistrations = filteredUsers.filter((u) => {
    const regDate = new Date(u.createdAt);
    const diffDays = (new Date() - regDate) / (1000 * 60 * 60 * 24);
    return diffDays <= 30;
  });

  const handleView = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const handleStatusChange = (regId, newStatus) => {
    setUsers((prev) =>
      prev.map((u) => (u.regId === regId ? { ...u, status: newStatus } : u))
    );
  };

  const handleRoleChange = (regId, newRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.regId === regId ? { ...u, role: newRole } : u))
    );
  };

  const handleToggleLock = (regId) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.regId === regId ? { ...u, locked: !u.locked } : u
      )
    );
  };

  // Export Functions
  const exportToExcel = (data, fileName) => {
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Users");
    XLSX.writeFile(wb, fileName);
  };

  const exportToPDF = (data, fileName, title) => {
    const doc = new jsPDF();
    doc.text(title, 14, 10);
    doc.autoTable({
      head: [["Reg ID", "Name", "Email", "Username", "Role", "Status", "Locked"]],
      body: data.map((u) => [
        u.regId,
        `${u.firstName} ${u.lastName}`,
        u.email,
        u.username,
        u.role,
        u.status,
        u.locked ? "Locked" : "Active",
      ]),
    });
    doc.save(fileName);
  };

  // Reusable table renderer
  const renderTable = (title, data, fileNamePrefix) => (
    <Card
      className="m-3 shadow-sm"
      style={{
        opacity: fadeIn ? 1 : 0,
        transition: "opacity 0.5s ease-in",
      }}
    >
      <Card.Body>
        <h4 className="text-center mb-3">{title}</h4>

        {/* Search & Export */}
        <div className="d-flex justify-content-between mb-3">
          <Form.Control
            type="text"
            placeholder="Search by name, email, or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              fontSize: "1rem",
              padding: "0.75rem",
              maxWidth: "400px",
            }}
          />
          <div>
            <Button
              variant="outline-success"
              className="me-2"
              onClick={() => exportToExcel(data, `${fileNamePrefix}.xlsx`)}
            >
              Export Excel
            </Button>
            <Button
              variant="outline-danger"
              onClick={() => exportToPDF(data, `${fileNamePrefix}.pdf`, title)}
            >
              Export PDF
            </Button>
          </div>
        </div>

        <Table striped bordered hover responsive>
          <thead style={{ backgroundColor: "#007bff", color: "#fff" }}>
            <tr style={{ textAlign: "center" }}>
              <th>Reg ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Username</th>
              <th>Role</th>
              <th>Status</th>
              <th>Locked</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {data.length > 0 ? (
              data.map((user) => (
                <tr key={user.regId} style={{ textAlign: "center" }}>
                  <td>{user.regId}</td>
                  <td>
                    {user.firstName} {user.lastName}
                  </td>
                  <td>{user.email}</td>
                  <td>{user.username}</td>
                  <td>
                    <Form.Select
                      size="sm"
                      value={user.role}
                      onChange={(e) =>
                        handleRoleChange(user.regId, e.target.value)
                      }
                    >
                      <option>Student</option>
                      <option>Parent</option>
                    </Form.Select>
                  </td>
                  <td>
                    <Badge
                      bg={
                        user.status === "Approved"
                          ? "success"
                          : user.status === "Rejected"
                          ? "danger"
                          : "warning"
                      }
                    >
                      {user.status}
                    </Badge>
                  </td>
                  <td>
                    <Badge bg={user.locked ? "dark" : "secondary"}>
                      {user.locked ? "Locked" : "Active"}
                    </Badge>
                  </td>
                  <td>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-1"
                      onClick={() => handleView(user)}
                    >
                      View
                    </Button>
                    <Button
                      variant="success"
                      size="sm"
                      className="me-1"
                      onClick={() =>
                        handleStatusChange(user.regId, "Approved")
                      }
                    >
                      Approve
                    </Button>
                    <Button
                      variant="danger"
                      size="sm"
                      className="me-1"
                      onClick={() =>
                        handleStatusChange(user.regId, "Rejected")
                      }
                    >
                      Reject
                    </Button>
                    <Button
                      variant={user.locked ? "warning" : "dark"}
                      size="sm"
                      onClick={() => handleToggleLock(user.regId)}
                    >
                      {user.locked ? "Unlock" : "Lock"}
                    </Button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="8" style={{ textAlign: "center", color: "#888" }}>
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );

  return (
    <>
      {/* 🔹 Top Stat Cards with Hover Effect */}
      <Row className="m-3">
        <Col md={6}>
          <Card
            className="shadow-sm text-center p-3"
            style={{
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0px 4px 20px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0px 2px 6px rgba(0,0,0,0.1)";
            }}
          >
            <h5>🆕 New Registrations</h5>
            <h3>{newRegistrations.length}</h3>
          </Card>
        </Col>
        <Col md={6}>
          <Card
            className="shadow-sm text-center p-3"
            style={{
              transition: "transform 0.3s, box-shadow 0.3s",
              cursor: "pointer",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow =
                "0px 4px 20px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0px 2px 6px rgba(0,0,0,0.1)";
            }}
          >
            <h5>👥 Total Users</h5>
            <h3>{users.length}</h3>
          </Card>
        </Col>
      </Row>

      {/* New Registrations Table */}
      {renderTable(
        "🆕 New Registrations (Last 30 days)",
        newRegistrations,
        "new_registrations"
      )}

      {/* Total Users Table */}
      {renderTable("👥 Total Users", filteredUsers, "total_users")}

      {/* Modal for user details */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>User Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {selectedUser && (
            <>
              <p><strong>Registration ID:</strong> {selectedUser.regId}</p>
              <p><strong>Name:</strong> {selectedUser.firstName} {selectedUser.lastName}</p>
              <p><strong>Email:</strong> {selectedUser.email}</p>
              <p><strong>Username:</strong> {selectedUser.username}</p>
              <p><strong>Role:</strong> {selectedUser.role}</p>
              <p><strong>Status:</strong> {selectedUser.status}</p>
              <p><strong>Account:</strong> {selectedUser.locked ? "Locked" : "Active"}</p>
            </>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default Registrations;
