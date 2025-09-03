
import React, { useState } from "react";
import {
  Card,
  Table,
  Badge,
  Row,
  Col,
  Form,
  InputGroup,
  Button,
  Modal,
  Alert,
} from "react-bootstrap";
import { Bar } from "react-chartjs-2";
import {
  FaSearch,
  FaEdit,
  FaTrash,
  FaDownload,
  FaMedal,
  FaAward,
} from "react-icons/fa";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
} from "chart.js";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

ChartJS.register(BarElement, CategoryScale, LinearScale, Legend, Tooltip);

const subjects = ["Math", "Science", "English", "History"];

// 🔹 Utility: Generate random student data
const generateStudent = (id, name) => {
  const scores = {
    Math: Math.floor(Math.random() * 41) + 60,
    Science: Math.floor(Math.random() * 41) + 60,
    English: Math.floor(Math.random() * 41) + 60,
    History: Math.floor(Math.random() * 41) + 60,
  };
  const average = Math.round(
    (scores.Math + scores.Science + scores.English + scores.History) / 4
  );
  const topSubject = Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );
  const improvement = Math.floor(Math.random() * 21);
  const badge = average > 90 ? "Gold" : average > 75 ? "Silver" : "Bronze";
  const completion = Math.floor(Math.random() * 21) + 80;
  const aiInsight =
    average > 85
      ? "High retention"
      : average < 70
      ? "Needs support"
      : "Steady";

  return {
    id,
    name,
    scores,
    average,
    topSubject,
    improvement,
    badge,
    completion,
    aiInsight,
  };
};

// 🔹 Static data (Class 7–12 with 6 students each)
const staticData = Array.from({ length: 6 }, (_, classIndex) => {
  const className = `Class ${classIndex + 7}`;
  const students = Array.from({ length: 6 }, (_, sIdx) =>
    generateStudent(
      `S${classIndex + 7}${sIdx + 1}`,
      `Student${classIndex + 7}${sIdx + 1}`
    )
  );
  return { className, students };
});

const calcSubjectAvg = (students) => {
  const avg = {};
  subjects.forEach((sub) => {
    avg[sub] = Math.round(
      students.reduce((sum, s) => sum + s.scores[sub], 0) / students.length
    );
  });
  return avg;
};

const Progress = () => {
  const [classData, setClassData] = useState(staticData);
  const [searchTerm, setSearchTerm] = useState("");
  const [editModal, setEditModal] = useState(false);
  const [editStudent, setEditStudent] = useState(null);
  const [setEditClassIdx] = useState(null);

  // 🔹 Filtering logic
  const filtered = classData
    .map((cls, idx) => {
      const students = cls.students.filter(
        (s) =>
          s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          s.id.toLowerCase().includes(searchTerm.toLowerCase())
      );
      const matchClass = cls.className
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      return {
        ...cls,
        students: matchClass ? cls.students : students,
        subjectAverages: calcSubjectAvg(
          matchClass ? cls.students : students
        ),
      };
    })
    .filter((cls) => cls.students.length || !searchTerm);

  // 🔹 Delete student
  const handleDelete = (classIdx, studentId) => {
    const updated = classData.map((cls, idx) => {
      if (idx === classIdx) {
        return {
          ...cls,
          students: cls.students.filter((s) => s.id !== studentId),
        };
      }
      return cls;
    });
    setClassData(updated);
  };

  const handleSave = () => {
    setEditModal(false);
  };

  // 🔹 Export to PDF
  const exportToPDF = () => {
    const input = document.getElementById("progress-report");
    html2canvas(input, { scale: 2 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("progress_report.pdf");
    });
  };

  return (
    <div className="p-3">
      <Alert variant="info" className="text-center">
        📊 AI Insights & Student Progress Tracking (Admin Dashboard)
      </Alert>

      {/* 🔹 Search Bar */}
      <InputGroup className="mb-4 w-50 mx-auto">
        <InputGroup.Text>
          <FaSearch />
        </InputGroup.Text>
        <Form.Control
          placeholder="Search by student ID, name, or class..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </InputGroup>

      {/* 🔹 Export Button */}
      <div className="text-end mb-3">
        <Button variant="outline-danger" size="sm" onClick={exportToPDF}>
          <FaDownload /> Export PDF
        </Button>
      </div>

      <div id="progress-report">
        {filtered.map((cls, idx) => (
          <div key={idx} className="mb-5">
            <Card className="shadow">
              <Card.Body>
                <h3 className="text-center mb-4">
                  {cls.className} - Group Insights
                </h3>
                <Row className="mb-4">
                  <Col>
                    <div style={{ height: "300px" }}>
                      <Bar
                        data={{
                          labels: subjects,
                          datasets: [
                            {
                              label: "Average Score",
                              data: subjects.map(
                                (sub) => cls.subjectAverages[sub]
                              ),
                              backgroundColor: [
                                "#007bff",
                                "#ffc107",
                                "#28a745",
                                "#dc3545",
                              ],
                            },
                          ],
                        }}
                        options={{
                          responsive: true,
                          maintainAspectRatio: false,
                          scales: { y: { beginAtZero: true, max: 100 } },
                        }}
                      />
                    </div>
                  </Col>
                </Row>

                {/* 🔹 Student Table */}
                <Table hover responsive bordered>
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Name</th>
                      {subjects.map((s) => (
                        <th key={s}>{s}</th>
                      ))}
                      <th>Avg</th>
                      <th>Top</th>
                      <th>Improvement</th>
                      <th>Badge</th>
                      <th>Completion</th>
                      <th>AI Insight</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cls.students.map((s) => (
                      <tr key={s.id}>
                        <td>{s.id}</td>
                        <td>{s.name}</td>
                        {subjects.map((sub) => (
                          <td key={sub}>{s.scores[sub]}%</td>
                        ))}
                        <td>
                          <strong>{s.average}%</strong>
                        </td>
                        <td>{s.topSubject}</td>
                        <td>
                          <Badge
                            bg={s.improvement > 10 ? "success" : "warning"}
                          >
                            {s.improvement}%
                          </Badge>
                        </td>
                        <td>
                          <Badge
                            bg={
                              s.badge === "Gold"
                                ? "warning"
                                : s.badge === "Silver"
                                ? "secondary"
                                : "info"
                            }
                          >
                            {s.badge === "Gold" ? (
                              <FaMedal />
                            ) : s.badge === "Silver" ? (
                              <FaAward />
                            ) : (
                              <FaAward />
                            )}{" "}
                            {s.badge}
                          </Badge>
                        </td>
                        <td>{s.completion}%</td>
                        <td>{s.aiInsight}</td>
                        <td>
                          <Button
                            size="sm"
                            variant="info"
                            onClick={() => {
                              setEditStudent(s);
                              setEditClassIdx(idx);
                              setEditModal(true);
                            }}
                          >
                            <FaEdit />
                          </Button>{" "}
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() => handleDelete(idx, s.id)}
                          >
                            <FaTrash />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </Table>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>

      {/* 🔹 Edit Modal */}
      <Modal show={editModal} centered onHide={() => setEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit Student</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {editStudent && (
            <Form>
              <Form.Group className="mb-2">
                <Form.Label>Name</Form.Label>
                <Form.Control value={editStudent.name} disabled />
              </Form.Group>
              {subjects.map((sub) => (
                <Form.Group key={sub} className="mb-2">
                  <Form.Label>{sub} Score</Form.Label>
                  <Form.Control
                    type="number"
                    min="0"
                    max="100"
                    value={editStudent.scores[sub]}
                    disabled
                  />
                </Form.Group>
              ))}
              <Form.Group className="mb-2">
                <Form.Label>AI Insight</Form.Label>
                <Form.Control value={editStudent.aiInsight} disabled />
              </Form.Group>
            </Form>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setEditModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave}>
            Save Changes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default Progress;
