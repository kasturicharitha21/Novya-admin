

import React, { useRef } from 'react'; 
import { Row, Col, Card, Table, Badge, Alert } from 'react-bootstrap';
import { Chart, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Bar } from 'react-chartjs-2';
import { FaChartBar, FaUsers, FaUser } from 'react-icons/fa';

// ✅ Register chart.js modules
Chart.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// ✨ Animation Style
const fadeInStyle = {
  opacity: 0,
  transform: 'translateY(20px)',
  animation: 'fadeInUp 0.6s forwards',
};

const fadeInDelay = (delay) => ({
  ...fadeInStyle,
  animationDelay: `${delay}s`
});

// Inject keyframes if not already present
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
  if ([...styleSheet.cssRules].findIndex(r => r.name === 'fadeInUp') === -1) {
    styleSheet.insertRule(keyframes, styleSheet.cssRules.length);
  }
}

// ✅ Hover effect style
const hoverStyle = {
  transition: 'transform 0.3s, box-shadow 0.3s',
};
const hoverStyleActive = {
  transform: 'translateY(-5px)',
  boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
};

const Overview = () => {
  const chartRef = useRef(null);

  // 💾 Static Data (AI Dashboard Style)
  const stats = {
    revenue: 12500,
    newUsers: 18,
    totalUsers: 120
  };

  const registrations = [
    { id: 1, name: "Sarah Lee", type: "Class 10", date: "2025-07-15", status: "Approved" },
    { id: 2, name: "David Miller", type: "Class 11", date: "2025-07-12", status: "Pending" },
    { id: 3, name: "Emma Watson", type: "Class 12", date: "2025-07-10", status: "Rejected" }
  ];

  // 📊 Class Performance Chart (Classes 7–12 only)
  const classPerformanceData = {
    labels: Array.from({ length: 6 }, (_, i) => `Class ${i + 7}`),
    datasets: [{
      label: 'Average Score (%)',
      data: [79, 83, 87, 84, 81, 89],
      backgroundColor: '#2196F3'
    }]
  };

  return (
    <div className="overview-page p-3">
      <Alert variant="info">📡 Static Data Loaded - Backend/API Not Required</Alert>

      {/* 🔹 Stats Cards */}
      <Row className="mb-4">
        <Col md={4}>
          <div style={fadeInDelay(0.1)}>
            <StatCard 
              icon={<FaChartBar />} 
              title="Subscription Revenue" 
              value={`₹${stats.revenue.toLocaleString()}`} 
              bg="primary" 
            />
          </div>
        </Col>
        <Col md={4}>
          <div style={fadeInDelay(0.2)}>
            <StatCard 
              icon={<FaUsers />} 
              title="New Users" 
              value={stats.newUsers} 
              bg="success" 
            />
          </div>
        </Col>
        <Col md={4}>
          <div style={fadeInDelay(0.3)}>
            <StatCard 
              icon={<FaUser />} 
              title="Total Users" 
              value={stats.totalUsers} 
              bg="info" 
            />
          </div>
        </Col>
      </Row>

      {/* 🔹 Charts Section */}
      <Row className="mb-4">
        <Col md={12}>
          <div style={fadeInDelay(0.4)}>
            <ChartCard title="Class Performance" data={classPerformanceData} ref={chartRef} maxY={100} />
          </div>
        </Col>
      </Row>

      {/* 🔹 Tables Section */}
      <Row>
        <Col md={12}>
          <div style={fadeInDelay(0.5)}>
            <DataTable title="Registrations" data={registrations} columns={['Name', 'Type', 'Date', 'Status']} />
          </div>
        </Col>
      </Row>
    </div>
  );
};

// 🔹 Small Components with Hover
const StatCard = ({ icon, title, value, bg }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <Card 
      className="stat-card text-center h-100 shadow"
      style={{ ...hoverStyle, ...(hover ? hoverStyleActive : {}) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Card.Body>
        <div className={`stat-icon bg-${bg} mb-2 p-2 text-white rounded`}>
          {icon}
        </div>
        <h4>{value}</h4>
        <p className="text-muted">{title}</p>
      </Card.Body>
    </Card>
  );
};

const ChartCard = React.forwardRef(({ title, data, maxY }, ref) => {
  const [hover, setHover] = React.useState(false);
  return (
    <Card 
      className="h-100 shadow"
      style={{ ...hoverStyle, ...(hover ? hoverStyleActive : {}) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Card.Body>
        <Card.Title className="text-center">{title}</Card.Title>
        <div style={{ height: '250px' }}>
          <Bar
            ref={ref}
            data={data}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              scales: maxY ? { y: { beginAtZero: true, max: maxY } } : undefined,
              plugins: {
                legend: { position: 'top' },
                title: { display: false } // 🚀 removed duplicate tagline
              }
            }}
          />
        </div>
      </Card.Body>
    </Card>
  );
});

const DataTable = ({ title, data, columns }) => {
  const [hover, setHover] = React.useState(false);
  return (
    <Card 
      className="h-100 shadow"
      style={{ ...hoverStyle, ...(hover ? hoverStyleActive : {}) }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Card.Body>
        <Card.Title className="text-center">{title}</Card.Title>
        <Table hover responsive>
          <thead>
            <tr>{columns.map(col => <th key={col}>{col}</th>)}</tr>
          </thead>
          <tbody>
            {data.map(item => (
              <tr key={item.id}>
                <td>{item.name}</td>
                <td>{item.type}</td>
                <td>{item.date}</td>
                <td>
                  <Badge bg={
                    item.status === 'Approved' ? 'success' :
                    item.status === 'Pending' ? 'warning' : 'danger'
                  }>
                    {item.status}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
};

export default Overview;
