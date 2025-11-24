
// import React, { useEffect, useState } from 'react';
// import { Container } from 'react-bootstrap';
// import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

// import Sidebar from './Sidebar';
// import TopBar from './TopBar';

// // Pages
// import Overview from './pages/Overview';
// import Payments from './pages/Payments';
// import Progress from './pages/Progress';
// import Freedemo from './pages/Freedemo';
// import Tickets from './pages/Tickets';
// import StudyPlan from './pages/Studyplan';
// import ContentQuiz from './pages/content & quiz';
// import AdminActivityLog from './pages/Admin activity log';
// import Registrations from './pages/Registrations';

// const AdminDashboard = () => {
//   const [darkMode, setDarkMode] = useState(false);
//   const [showSidebar, setShowSidebar] = useState(true);
//   const location = useLocation();

// useEffect(() => {
//   const pathToTitle = {
//     overview: 'Dashboard Overview',
//     payments: 'Payment & Subscription',
//     progress: 'Student Progress',
//     freedemo: 'Free Demo',
//     tickets: 'Tickets & Support',
//     studyplan: 'Study Plan',
//     'content-quiz': 'Content & Quizzes',
//     'admin-logs': 'Admin Logs',
//     registrations: 'New Registrations',
//   };
  
//   // Get the first segment after /dashboard/
//   const pathSegments = location.pathname.split('/').filter(segment => segment);
//   const currentPath = pathSegments[1] || 'overview'; // Get the second segment or default to 'overview'
  
//   // Only set title if it's a valid path
//   if (pathToTitle[currentPath]) {
//     document.title = `${pathToTitle[currentPath]} | Prime Minds - Admin Panel`;
//   } else {
//     document.title = 'Admin Dashboard | Prime Minds - Admin Panel';
//   }
// }, [location.pathname]);

//   return (
//     <div className={`admin-dashboard ${darkMode ? 'dark-mode' : ''}`}>
//       <TopBar
//         darkMode={darkMode}
//         setDarkMode={setDarkMode}
//         showSidebar={showSidebar}
//         toggleSidebar={() => setShowSidebar(!showSidebar)}
//       />

//       <Sidebar showSidebar={showSidebar} darkMode={darkMode} setShowSidebar={setShowSidebar} />

//       <main className="main-content">
//         <Container fluid className="py-4">
//          <Routes>
//   <Route path="/" element={<Navigate to="overview" replace />} />
//   <Route path="overview" element={<Overview />} />
//   <Route path="payments" element={<Payments />} />
//   <Route path="progress" element={<Progress />} />
//   <Route path="freedemo" element={<Freedemo />} />
//   <Route path="tickets" element={<Tickets />} />
//   <Route path="studyplan" element={<StudyPlan />} />
//   <Route path="content-quiz" element={<ContentQuiz />} />
//   <Route path="admin-logs" element={<AdminActivityLog />} />
//   <Route path="registrations" element={<Registrations />} />
//   {/* Add catch-all route for invalid nested paths */}
//   <Route path="*" element={<Navigate to="overview" replace />} />
// </Routes>
//         </Container>
//       </main>
//     </div>
//   );
// };

// export default AdminDashboard;

import React, { useEffect, useState } from 'react';
import { Container } from 'react-bootstrap';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';

import Sidebar from './Sidebar';
import TopBar from './TopBar';

// Pages
import Overview from './pages/Overview';
import Payments from './pages/Payments';
import Progress from './pages/Progress';
import Freedemo from './pages/Freedemo';
import Tickets from './pages/Tickets';
import AdminActivityLog from './pages/Admin activity log';
import Registrations from './pages/Registrations';

const AdminDashboard = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const location = useLocation();

  useEffect(() => {
    const pathToTitle = {
      overview: 'Dashboard Overview',
      payments: 'Payment & Subscription',
      progress: 'Student Progress',
      freedemo: 'Free Demo',
      tickets: 'Tickets & Support',
      'admin-logs': 'Admin Logs',
      registrations: 'New Registrations',
    };
    
    // Get the first segment after /dashboard/
    const pathSegments = location.pathname.split('/').filter(segment => segment);
    const currentPath = pathSegments[1] || 'overview'; // Get the second segment or default to 'overview'
    
    // Only set title if it's a valid path
    if (pathToTitle[currentPath]) {
      document.title = `${pathToTitle[currentPath]} | Prime Minds - Admin Panel`;
    } else {
      document.title = 'Admin Dashboard | Prime Minds - Admin Panel';
    }
  }, [location.pathname]);

  return (
    <div className={`admin-dashboard ${darkMode ? 'dark-mode' : ''}`}>
      <TopBar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        showSidebar={showSidebar}
        toggleSidebar={() => setShowSidebar(!showSidebar)}
      />

      <Sidebar showSidebar={showSidebar} darkMode={darkMode} setShowSidebar={setShowSidebar} />

      <main className="main-content">
        <Container fluid className="py-4">
          <Routes>
            <Route path="/" element={<Navigate to="overview" replace />} />
            <Route path="overview" element={<Overview />} />
            <Route path="payments" element={<Payments />} />
            <Route path="progress" element={<Progress />} />
            <Route path="freedemo" element={<Freedemo />} />
            <Route path="tickets" element={<Tickets />} />
            <Route path="admin-logs" element={<AdminActivityLog />} />
            <Route path="registrations" element={<Registrations />} />
            {/* Add catch-all route for invalid nested paths */}
            <Route path="*" element={<Navigate to="overview" replace />} />
          </Routes>
        </Container>
      </main>
    </div>
  );
};

export default AdminDashboard;
