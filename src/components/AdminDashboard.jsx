
import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

// Import components
import Overview from "./pages/Overview";
import Payments from "./pages/Payments";
import Progress from "./pages/Progress";
import Rewards from "./pages/Rewards";
import Tickets from "./pages/Tickets";
import StudyPlan from "./pages/Studyplan";             // ✅ fixed import
import ContentQuiz from "./pages/content & quiz";      // ✅ fixed import
import AdminActivityLog from "./pages/Admin activity log"; // ✅ fixed import
import Registrations from "./pages/Registrations";


const AdminDashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [activeComponent, setActiveComponent] = useState("Overview");

  // ✅ Update browser tab title
  useEffect(() => {
    const titles = {
      "Overview": "Dashboard Overview",
      "Payments and Subscription": "Payment & Subscription",
      "Progress": "Student Progress",
      "Rewards": "Rewards & Recognition",
      "Support and Tickets": "Tickets & Support",
      "Study Plan": "Study Plan",
      "Content & Quiz": "Content & Quizzes",
      "Admin Activity Log": "Admin Logs",
      "Registrations": "New Registrations",
      
    };

    if (titles[activeComponent]) {
      document.title = `${titles[activeComponent]} | Prime Minds - Admin Panel`;
    } else {
      document.title = "Admin Dashboard | Prime Minds - Admin Panel";
    }
  }, [activeComponent]);

  // ✅ Render correct component
  const renderActiveComponent = () => {
    switch (activeComponent) {
      case "Overview": return <Overview />;
      case "Payments and Subscription": return <Payments />;
      case "Progress": return <Progress />;
      case "Rewards": return <Rewards />;
      case "Support and Tickets": return <Tickets />;
      case "Study Plan": return <StudyPlan />;
      case "Content & Quiz": return <ContentQuiz />;
      case "Admin Activity Log": return <AdminActivityLog />;
      case "Registrations": return <Registrations />;
      
      default: return <Overview />;
    }
  };

  return (
    <div className={`admin-dashboard ${darkMode ? "dark-mode" : ""}`}>
      <TopBar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        showSidebar={showSidebar}
        toggleSidebar={() => setShowSidebar(!showSidebar)}
      />

      <Sidebar
        showSidebar={showSidebar}
        darkMode={darkMode}
        setActiveComponent={setActiveComponent}
        setShowSidebar={setShowSidebar}
      />

      <main className="main-content">
        <Container fluid className="py-4">
          {renderActiveComponent()}
        </Container>
      </main>
    </div>
  );
};

export default AdminDashboard;
