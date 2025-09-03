// // // import React from 'react';
// // // import { Card } from 'react-bootstrap';

// // // const Payments = () => {
// // //   return (
// // //     <div style={{ padding: '2rem', backgroundColor: '#ffffff', minHeight: '100vh' }}>
// // //       <Card className="shadow-sm border-0" style={{ backgroundColor: '#ffffff' }}>
// // //         <Card.Body>
// // //           <h3 className="text-dark mb-0">📄 Payment Records</h3>
// // //         </Card.Body>
// // //       </Card>
// // //     </div>
// // //   );
// // // };

// // // export default Payments;


// // import React, { useState, useEffect } from 'react';
// // import { Card, Table, Form, Row, Col, Button, Badge } from 'react-bootstrap';

// // const sampleData = [
// //   {
// //     id: 1,
// //     name: 'John Doe',
// //     userType: 'Student',
// //     class: '10th',
// //     plan: 'Gold',
// //     action: 'Upgrade',
// //     status: 'Success',
// //     date: '2025-07-25',
// //     amount: 3600,
// //   },
// //   {
// //     id: 2,
// //     name: 'Priya Sharma',
// //     userType: 'Parent',
// //     class: '8th',
// //     plan: 'Basic',
// //     action: 'Subscription Renewal',
// //     status: 'Pending',
// //     date: '2025-07-20',
// //     amount: 500,
// //   },
// //   {
// //     id: 3,
// //     name: 'Rahul Singh',
// //     userType: 'Student',
// //     class: '12th',
// //     plan: 'Platinum',
// //     action: 'Plan Purchase',
// //     status: 'Success',
// //     date: '2025-07-22',
// //     amount: 3600,
// //   },
// // ];

// // const Payments = () => {
// //   const [payments, setPayments] = useState(sampleData);
// //   const [filters, setFilters] = useState({
// //     userType: '',
// //     class: '',
// //     status: '',
// //     from: '',
// //     to: '',
// //   });

// //   const handleFilter = () => {
// //     let filtered = [...sampleData];

// //     if (filters.userType)
// //       filtered = filtered.filter(p => p.userType === filters.userType);

// //     if (filters.class)
// //       filtered = filtered.filter(p => p.class === filters.class);

// //     if (filters.status)
// //       filtered = filtered.filter(p => p.status === filters.status);

// //     if (filters.from)
// //       filtered = filtered.filter(p => new Date(p.date) >= new Date(filters.from));

// //     if (filters.to)
// //       filtered = filtered.filter(p => new Date(p.date) <= new Date(filters.to));

// //     setPayments(filtered);
// //   };

// //   useEffect(() => {
// //     handleFilter();
// //     // eslint-disable-next-line
// //   }, [filters]);

// //   return (
// //     <div style={{ padding: '2rem', backgroundColor: '#ffffff', minHeight: '100vh' }}>
// //       <Card className="shadow-sm border-0 mb-4">
// //         <Card.Body>
// //           <h3 className="text-dark mb-0">📄 Payments & Subscriptions</h3>
// //         </Card.Body>
// //       </Card>

// //       <Card className="mb-4 shadow-sm border-0">
// //         <Card.Body>
// //           <h5 className="mb-3 text-dark">🔍 Filters</h5>
// //           <Form>
// //             <Row className="g-2">
// //               <Col md={3}>
// //                 <Form.Select
// //                   value={filters.userType}
// //                   onChange={(e) => setFilters({ ...filters, userType: e.target.value })}
// //                 >
// //                   <option value="">All User Types</option>
// //                   <option>Student</option>
// //                   <option>Parent</option>
// //                 </Form.Select>
// //               </Col>
// //               <Col md={2}>
// //                 <Form.Control
// //                   type="text"
// //                   placeholder="Class (e.g., 10th)"
// //                   value={filters.class}
// //                   onChange={(e) => setFilters({ ...filters, class: e.target.value })}
// //                 />
// //               </Col>
// //               <Col md={2}>
// //                 <Form.Select
// //                   value={filters.status}
// //                   onChange={(e) => setFilters({ ...filters, status: e.target.value })}
// //                 >
// //                   <option value="">All Status</option>
// //                   <option>Success</option>
// //                   <option>Pending</option>
// //                   <option>Failed</option>
// //                 </Form.Select>
// //               </Col>
// //               <Col md={2}>
// //                 <Form.Control
// //                   type="date"
// //                   value={filters.from}
// //                   onChange={(e) => setFilters({ ...filters, from: e.target.value })}
// //                 />
// //               </Col>
// //               <Col md={2}>
// //                 <Form.Control
// //                   type="date"
// //                   value={filters.to}
// //                   onChange={(e) => setFilters({ ...filters, to: e.target.value })}
// //                 />
// //               </Col>
// //               <Col md={1}>
// //                 <Button variant="primary" onClick={handleFilter} className="w-100">Go</Button>
// //               </Col>
// //             </Row>
// //           </Form>
// //         </Card.Body>
// //       </Card>

// //       <Card className="shadow-sm border-0">
// //         <Card.Body>
// //           <h5 className="text-dark mb-3">💰 Payment History</h5>
// //           <Table responsive hover bordered className="text-center">
// //             <thead className="table-dark">
// //               <tr>
// //                 <th>#</th>
// //                 <th>Name</th>
// //                 <th>User Type</th>
// //                 <th>Class</th>
// //                 <th>Plan</th>
// //                 <th>Action</th>
// //                 <th>Status</th>
// //                 <th>Amount</th>
// //                 <th>Date</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {payments.length === 0 ? (
// //                 <tr>
// //                   <td colSpan="9">No records found</td>
// //                 </tr>
// //               ) : (
// //                 payments.map((item, idx) => (
// //                   <tr key={item.id}>
// //                     <td>{idx + 1}</td>
// //                     <td>{item.name}</td>
// //                     <td>{item.userType}</td>
// //                     <td>{item.class}</td>
// //                     <td>{item.plan}</td>
// //                     <td>{item.action}</td>
// //                     <td>
// //                       <Badge
// //                         bg={
// //                           item.status === 'Success'
// //                             ? 'success'
// //                             : item.status === 'Pending'
// //                             ? 'warning'
// //                             : 'danger'
// //                         }
// //                       >
// //                         {item.status}
// //                       </Badge>
// //                     </td>
// //                     <td>₹{item.amount}</td>
// //                     <td>{item.date}</td>
// //                   </tr>
// //                 ))
// //               )}
// //             </tbody>
// //           </Table>
// //         </Card.Body>
// //       </Card>
// //     </div>
// //   );
// // };

// // export default Payments;
// // 📌 Payments.jsx
// import React, { useState, useEffect } from 'react';
// import { Card, Table, Form, Row, Col, Button, Badge } from 'react-bootstrap';

// // 🔹 Sample Static Data
// const sampleData = [
//   {
//     id: 1,
//     name: 'John Doe',
//     userType: 'Student',
//     class: '10th',
//     plan: 'Gold',
//     action: 'Upgrade',
//     status: 'Success',
//     date: '2025-07-25',
//     amount: 3600,
//   },
//   {
//     id: 2,
//     name: 'Priya Sharma',
//     userType: 'Parent',
//     class: '8th',
//     plan: 'Basic',
//     action: 'Subscription Renewal',
//     status: 'Pending',
//     date: '2025-07-20',
//     amount: 500,
//   },
//   {
//     id: 3,
//     name: 'Rahul Singh',
//     userType: 'Student',
//     class: '12th',
//     plan: 'Platinum',
//     action: 'Plan Purchase',
//     status: 'Success',
//     date: '2025-07-22',
//     amount: 3600,
//   },
// ];

// // ✨ Animation Style
// const fadeInStyle = {
//   opacity: 0,
//   transform: 'translateY(15px)',
//   animation: 'fadeInUp 0.6s forwards',
// };
// const fadeInDelay = (delay) => ({
//   ...fadeInStyle,
//   animationDelay: `${delay}s`,
// });

// // Add CSS keyframes dynamically
// if (typeof document !== 'undefined') {
//   const styleSheet = document.styleSheets[0];
//   const keyframes = `
//     @keyframes fadeInUp {
//       to {
//         opacity: 1;
//         transform: translateY(0);
//       }
//     }
//   `;
//   if (![...styleSheet.cssRules].some(r => r.name === 'fadeInUp')) {
//     styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
//   }
// }

// const Payments = () => {
//   const [payments, setPayments] = useState(sampleData);
//   const [filters, setFilters] = useState({
//     userType: '',
//     class: '',
//     status: '',
//     from: '',
//     to: '',
//   });

//   // 🔹 Handle Filters
//   const handleFilter = () => {
//     let filtered = [...sampleData];

//     if (filters.userType)
//       filtered = filtered.filter((p) => p.userType === filters.userType);

//     if (filters.class)
//       filtered = filtered.filter((p) =>
//         p.class.toLowerCase().includes(filters.class.toLowerCase())
//       );

//     if (filters.status)
//       filtered = filtered.filter((p) => p.status === filters.status);

//     if (filters.from)
//       filtered = filtered.filter((p) => new Date(p.date) >= new Date(filters.from));

//     if (filters.to)
//       filtered = filtered.filter((p) => new Date(p.date) <= new Date(filters.to));

//     setPayments(filtered);
//   };

//   useEffect(() => {
//     handleFilter();
//     // eslint-disable-next-line
//   }, [filters]);

//   // 🔹 AI Insights (Summary Stats)
//   const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
//   const successCount = payments.filter((p) => p.status === 'Success').length;
//   const pendingCount = payments.filter((p) => p.status === 'Pending').length;
//   const failedCount = payments.filter((p) => p.status === 'Failed').length;
//   const successRate = payments.length
//     ? Math.round((successCount / payments.length) * 100)
//     : 0;

//   return (
//     <div style={{ padding: '2rem', backgroundColor: '#ffffff', minHeight: '100vh' }}>
//       {/* 🔹 Header */}
//       <Card className="shadow-sm border-0 mb-4">
//         <Card.Body>
//           <h3 className="text-dark mb-0">📄 Payments & Subscriptions</h3>
//         </Card.Body>
//       </Card>

//       {/* 🔹 AI Summary Cards */}
//       <Row className="mb-4">
//         <Col md={3}>
//           <div style={fadeInDelay(0.1)}>
//             <SummaryCard title="💰 Total Revenue" value={`₹${totalRevenue}`} bg="primary" />
//           </div>
//         </Col>
//         <Col md={3}>
//           <div style={fadeInDelay(0.2)}>
//             <SummaryCard title="✅ Success Rate" value={`${successRate}%`} bg="success" />
//           </div>
//         </Col>
//         <Col md={3}>
//           <div style={fadeInDelay(0.3)}>
//             <SummaryCard title="🕒 Pending" value={pendingCount} bg="warning" />
//           </div>
//         </Col>
//         <Col md={3}>
//           <div style={fadeInDelay(0.4)}>
//             <SummaryCard title="❌ Failed" value={failedCount} bg="danger" />
//           </div>
//         </Col>
//       </Row>

//       {/* 🔹 Filters */}
//       <Card className="mb-4 shadow-sm border-0">
//         <Card.Body>
//           <h5 className="mb-3 text-dark">🔍 Filters</h5>
//           <Form>
//             <Row className="g-2">
//               <Col md={3}>
//                 <Form.Select
//                   value={filters.userType}
//                   onChange={(e) => setFilters({ ...filters, userType: e.target.value })}
//                 >
//                   <option value="">All User Types</option>
//                   <option>Student</option>
//                   <option>Parent</option>
//                 </Form.Select>
//               </Col>
//               <Col md={2}>
//                 <Form.Control
//                   type="text"
//                   placeholder="Class (e.g., 10th)"
//                   value={filters.class}
//                   onChange={(e) => setFilters({ ...filters, class: e.target.value })}
//                 />
//               </Col>
//               <Col md={2}>
//                 <Form.Select
//                   value={filters.status}
//                   onChange={(e) => setFilters({ ...filters, status: e.target.value })}
//                 >
//                   <option value="">All Status</option>
//                   <option>Success</option>
//                   <option>Pending</option>
//                   <option>Failed</option>
//                 </Form.Select>
//               </Col>
//               <Col md={2}>
//                 <Form.Control
//                   type="date"
//                   value={filters.from}
//                   onChange={(e) => setFilters({ ...filters, from: e.target.value })}
//                 />
//               </Col>
//               <Col md={2}>
//                 <Form.Control
//                   type="date"
//                   value={filters.to}
//                   onChange={(e) => setFilters({ ...filters, to: e.target.value })}
//                 />
//               </Col>
//               <Col md={1}>
//                 <Button variant="primary" onClick={handleFilter} className="w-100">
//                   Go
//                 </Button>
//               </Col>
//             </Row>
//           </Form>
//         </Card.Body>
//       </Card>

//       {/* 🔹 Payment Table */}
//       <Card className="shadow-sm border-0">
//         <Card.Body>
//           <h5 className="text-dark mb-3">💳 Payment History</h5>
//           <Table responsive hover bordered className="text-center">
//             <thead className="table-dark">
//               <tr>
//                 <th>#</th>
//                 <th>Name</th>
//                 <th>User Type</th>
//                 <th>Class</th>
//                 <th>Plan</th>
//                 <th>Action</th>
//                 <th>Status</th>
//                 <th>Amount</th>
//                 <th>Date</th>
//               </tr>
//             </thead>
//             <tbody>
//               {payments.length === 0 ? (
//                 <tr>
//                   <td colSpan="9">⚠️ No records found</td>
//                 </tr>
//               ) : (
//                 payments.map((item, idx) => (
//                   <tr key={item.id}>
//                     <td>{idx + 1}</td>
//                     <td>{item.name}</td>
//                     <td>{item.userType}</td>
//                     <td>{item.class}</td>
//                     <td>{item.plan}</td>
//                     <td>{item.action}</td>
//                     <td>
//                       <Badge
//                         bg={
//                           item.status === 'Success'
//                             ? 'success'
//                             : item.status === 'Pending'
//                             ? 'warning'
//                             : 'danger'
//                         }
//                       >
//                         {item.status}
//                       </Badge>
//                     </td>
//                     <td>₹{item.amount}</td>
//                     <td>{item.date}</td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </Table>
//         </Card.Body>
//       </Card>
//     </div>
//   );
// };

// // 🔹 Summary Card Component
// const SummaryCard = ({ title, value, bg }) => (
//   <Card className="text-center shadow-sm border-0 h-100">
//     <Card.Body>
//       <div className={`p-3 rounded text-white bg-${bg} mb-2`}>
//         <h4>{value}</h4>
//       </div>
//       <p className="text-muted mb-0">{title}</p>
//     </Card.Body>
//   </Card>
// );

// export default Payments;


// 📌 Payments.jsx
import React, { useState, useEffect } from "react";
import {
  Card,
  Table,
  Form,
  Row,
  Col,
  Button,
  Badge,
  InputGroup,
} from "react-bootstrap";
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

// 🔹 Sample Static Data
const sampleData = [
  {
    id: 101,
    transactionId: "TXN123456",
    name: "John Doe",
    userType: "Student",
    class: "10th",
    plan: "Gold",
    action: "Upgrade",
    status: "Success",
    date: "2025-07-25",
    amount: 3600,
  },
  {
    id: 102,
    transactionId: "TXN123457",
    name: "Priya Sharma",
    userType: "Parent",
    class: "8th",
    plan: "Basic",
    action: "Subscription Renewal",
    status: "Pending",
    date: "2025-07-20",
    amount: 500,
  },
  {
    id: 103,
    transactionId: "TXN123458",
    name: "Rahul Singh",
    userType: "Student",
    class: "12th",
    plan: "Platinum",
    action: "Plan Purchase",
    status: "Failed",
    date: "2025-07-22",
    amount: 3600,
  },
  {
    id: 104,
    transactionId: "TXN123459",
    name: "Aarav Mehta",
    userType: "Student",
    class: "11th",
    plan: "Gold",
    action: "Downgrade",
    status: "Success",
    date: "2025-07-18",
    amount: 2000,
  },
];

// ✨ Animation Style
const fadeInStyle = {
  opacity: 0,
  transform: "translateY(15px)",
  animation: "fadeInUp 0.6s forwards",
};
const fadeInDelay = (delay) => ({
  ...fadeInStyle,
  animationDelay: `${delay}s`,
});

// Add CSS keyframes dynamically
if (typeof document !== "undefined") {
  const styleSheet = document.styleSheets[0];
  const keyframes = `
    @keyframes fadeInUp {
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `;
  if (![...styleSheet.cssRules].some((r) => r.name === "fadeInUp")) {
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
  }
}

const Payments = () => {
  const [payments, setPayments] = useState(sampleData);
  const [filters, setFilters] = useState({
    userType: "",
    class: "",
    status: "",
    from: "",
    to: "",
    search: "",
  });

  // 🔹 Handle Filters
  const handleFilter = () => {
    let filtered = [...sampleData];

    if (filters.userType)
      filtered = filtered.filter((p) => p.userType === filters.userType);

    if (filters.class)
      filtered = filtered.filter((p) =>
        p.class.toLowerCase().includes(filters.class.toLowerCase())
      );

    if (filters.status)
      filtered = filtered.filter((p) => p.status === filters.status);

    if (filters.from)
      filtered = filtered.filter(
        (p) => new Date(p.date) >= new Date(filters.from)
      );

    if (filters.to)
      filtered = filtered.filter((p) => new Date(p.date) <= new Date(filters.to));

    if (filters.search)
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          p.transactionId
            .toLowerCase()
            .includes(filters.search.toLowerCase()) ||
          p.plan.toLowerCase().includes(filters.search.toLowerCase())
      );

    setPayments(filtered);
  };

  useEffect(() => {
    handleFilter();
    // eslint-disable-next-line
  }, [filters]);

  // 🔹 AI Insights (Summary Stats)
  const totalRevenue = payments.reduce((sum, p) => sum + p.amount, 0);
  const successCount = payments.filter((p) => p.status === "Success").length;
  const pendingCount = payments.filter((p) => p.status === "Pending").length;
  const failedCount = payments.filter((p) => p.status === "Failed").length;
  const successRate = payments.length
    ? Math.round((successCount / payments.length) * 100)
    : 0;

  // 📂 Export Functions
  const exportToExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(payments);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Payments");
    XLSX.writeFile(workbook, "payments_report.xlsx");
  };

  const exportToPDF = () => {
    const input = document.getElementById("paymentsTable");
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save("payments_report.pdf");
    });
  };

  return (
    <div
      style={{
        padding: "2rem",
        backgroundColor: "#ffffff",
        minHeight: "100vh",
      }}
    >
      {/* 🔹 Header */}
      <Card className="shadow-sm border-0 mb-4">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <h3 className="text-dark mb-0">📄 Payments & Subscriptions</h3>
          <div>
            <Button variant="outline-success" size="sm" onClick={exportToExcel}>
              ⬇️ Excel
            </Button>{" "}
            <Button variant="outline-danger" size="sm" onClick={exportToPDF}>
              ⬇️ PDF
            </Button>
          </div>
        </Card.Body>
      </Card>

      {/* 🔹 AI Summary Cards */}
      <Row className="mb-4">
        <Col md={3}>
          <div style={fadeInDelay(0.1)}>
            <SummaryCard
              title="💰 Total Revenue"
              value={`₹${totalRevenue}`}
              bg="primary"
            />
          </div>
        </Col>
        <Col md={3}>
          <div style={fadeInDelay(0.2)}>
            <SummaryCard
              title="✅ Success Rate"
              value={`${successRate}%`}
              bg="success"
            />
          </div>
        </Col>
        <Col md={3}>
          <div style={fadeInDelay(0.3)}>
            <SummaryCard title="🕒 Pending" value={pendingCount} bg="warning" />
          </div>
        </Col>
        <Col md={3}>
          <div style={fadeInDelay(0.4)}>
            <SummaryCard title="❌ Failed" value={failedCount} bg="danger" />
          </div>
        </Col>
      </Row>

      {/* 🔹 Filters */}
      <Card className="mb-4 shadow-sm border-0">
        <Card.Body>
          <h5 className="mb-3 text-dark">🔍 Filters</h5>
          <Form>
            <Row className="g-2">
              <Col md={3}>
                <Form.Select
                  value={filters.userType}
                  onChange={(e) =>
                    setFilters({ ...filters, userType: e.target.value })
                  }
                >
                  <option value="">All User Types</option>
                  <option>Student</option>
                  <option>Parent</option>
                </Form.Select>
              </Col>
              <Col md={2}>
                <Form.Control
                  type="text"
                  placeholder="Class (e.g., 10th)"
                  value={filters.class}
                  onChange={(e) =>
                    setFilters({ ...filters, class: e.target.value })
                  }
                />
              </Col>
              <Col md={2}>
                <Form.Select
                  value={filters.status}
                  onChange={(e) =>
                    setFilters({ ...filters, status: e.target.value })
                  }
                >
                  <option value="">All Status</option>
                  <option>Success</option>
                  <option>Pending</option>
                  <option>Failed</option>
                </Form.Select>
              </Col>
              <Col md={2}>
                <Form.Control
                  type="date"
                  value={filters.from}
                  onChange={(e) =>
                    setFilters({ ...filters, from: e.target.value })
                  }
                />
              </Col>
              <Col md={2}>
                <Form.Control
                  type="date"
                  value={filters.to}
                  onChange={(e) =>
                    setFilters({ ...filters, to: e.target.value })
                  }
                />
              </Col>
              <Col md={1}>
                <Button
                  variant="primary"
                  onClick={handleFilter}
                  className="w-100"
                >
                  Go
                </Button>
              </Col>
            </Row>
            <Row className="mt-3">
              <Col md={4}>
                <InputGroup>
                  <Form.Control
                    placeholder="🔎 Quick Search (name, txn ID, plan)"
                    value={filters.search}
                    onChange={(e) =>
                      setFilters({ ...filters, search: e.target.value })
                    }
                  />
                </InputGroup>
              </Col>
            </Row>
          </Form>
        </Card.Body>
      </Card>

      {/* 🔹 Payment Table */}
      <Card className="shadow-sm border-0">
        <Card.Body>
          <h5 className="text-dark mb-3">💳 Payment History</h5>
          <div id="paymentsTable">
            <Table responsive hover bordered className="text-center">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Txn ID</th>
                  <th>Name</th>
                  <th>User Type</th>
                  <th>Class</th>
                  <th>Plan</th>
                  <th>Action</th>
                  <th>Status</th>
                  <th>Amount</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {payments.length === 0 ? (
                  <tr>
                    <td colSpan="10">⚠️ No records found</td>
                  </tr>
                ) : (
                  payments.map((item, idx) => (
                    <tr key={item.id}>
                      <td>{idx + 1}</td>
                      <td>{item.transactionId}</td>
                      <td>{item.name}</td>
                      <td>{item.userType}</td>
                      <td>{item.class}</td>
                      <td>{item.plan}</td>
                      <td>{item.action}</td>
                      <td>
                        <Badge
                          bg={
                            item.status === "Success"
                              ? "success"
                              : item.status === "Pending"
                              ? "warning"
                              : "danger"
                          }
                        >
                          {item.status}
                        </Badge>
                      </td>
                      <td>₹{item.amount}</td>
                      <td>{item.date}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </Table>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

// 🔹 Summary Card Component
const SummaryCard = ({ title, value, bg }) => (
  <Card className="text-center shadow-sm border-0 h-100">
    <Card.Body>
      <div className={`p-3 rounded text-white bg-${bg} mb-2`}>
        <h4>{value}</h4>
      </div>
      <p className="text-muted mb-0">{title}</p>
    </Card.Body>
  </Card>
);

export default Payments;
