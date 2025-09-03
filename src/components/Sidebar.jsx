
import React, { useState, useEffect } from 'react';
import { Nav, Offcanvas, Form, InputGroup } from 'react-bootstrap';
import {
  FaTachometerAlt, FaMoneyBill, FaChartLine, FaAward,
  FaTicketAlt, FaHeadset, FaHistory, FaUserClock,
  FaUserPlus, FaSearch
} from 'react-icons/fa';

const Sidebar = ({ showSidebar, darkMode, setActiveComponent, setShowSidebar }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleItems, setVisibleItems] = useState([]);
  const [activeItem, setActiveItem] = useState('Overview'); // ✅ Track active menu

  const menuItems = [
    { name: 'Overview', icon: <FaTachometerAlt /> },
    { name: 'Payments and Subscription', icon: <FaMoneyBill /> },
    { name: 'Progress', icon: <FaChartLine /> },
    { name: 'Rewards', icon: <FaAward /> },
    { name: 'Support and Tickets', icon: <FaTicketAlt /> },
    { name: 'Study Plan', icon: <FaHeadset /> },
    { name: 'Content & Quiz', icon: <FaHistory /> },
    { name: 'Admin Activity Log', icon: <FaUserClock /> },
    { name: 'Registrations', icon: <FaUserPlus /> },
  ];

  const handleMenuItemClick = (name) => {
    setActiveComponent(name);
    setActiveItem(name); // ✅ Highlight selected menu
    if (window.innerWidth <= 992) {
      setShowSidebar(false);
    }
  };

  const filteredItems = menuItems.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  useEffect(() => {
    setVisibleItems([]);
    filteredItems.forEach((_, index) => {
      setTimeout(() => {
        setVisibleItems((prev) => [...prev, index]);
      }, index * 100);
    });
  }, [searchQuery]);
  // ✅ Hover & Active styles
  const getHoverStyle = (name, isActive) => {
    if (isActive) {
      return {
        background: 'linear-gradient(90deg, #1e3c72, #2a5298)', // 🔵 Blue gradient
        color: '#fff',
        fontWeight: 'bold',
        transform: 'scale(1.05)',
      };
    }
    switch (name) {
      case 'Overview':
        return { transform: 'scale(1.05)', backgroundColor: '#f1f3f5' };
      case 'Payments and Subscription':
        return { transform: 'translateX(8px)', backgroundColor: '#e3f2fd' }; // light blue
      case 'Progress':
        return { backgroundColor: '#e7f5ff', borderRadius: '8px' };
      case 'Rewards':
        return { transform: 'scale(1.1)', backgroundColor: '#edf2ff' }; // light indigo
      default:
        return { transform: 'scale(1.03)', backgroundColor: '#f8f9fa' };
    }
  };

  return (
    <Offcanvas
      show={showSidebar}
      onHide={() => setShowSidebar(false)}
      responsive="lg"
      className="sidebar"
      backdrop={false}
    >
      <Offcanvas.Header closeButton closeVariant={darkMode ? 'white' : undefined}>
        <div className="d-flex align-items-center">
          <img
            src="/NOVYA LOGO (1).png"
            alt="NOVYA Logo"
            style={{
              width: '50px',
              height: '70px',
              marginRight: '10px',
              borderRadius: '10px',
              objectFit: 'cover',
              background: 'white',
            }}
          />
          <h4
            className="m-0"
            style={{
              fontSize: '1.8rem',
              background: 'linear-gradient(90deg, #1e3c72, #2a5298)', // 🔵 Blue text gradient
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontWeight: 'bold'
            }}
          >
            NOVYA
          </h4>
        </div>
      </Offcanvas.Header>

      <Offcanvas.Body style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflowY: 'auto' }}>
        <Form className="mb-3">
          <InputGroup>
            <InputGroup.Text>
              <FaSearch style={{ color: '#000' }} />
            </InputGroup.Text>
            <Form.Control
              placeholder="Search menu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </InputGroup>
        </Form>

        <Nav className="flex-column">
          {filteredItems.map((item, index) => {
            const isActive = activeItem === item.name;
            return (
              <Nav.Link
                key={item.name}
                onClick={() => handleMenuItemClick(item.name)}
                className="menu-item"
                style={{
                  opacity: visibleItems.includes(index) ? 1 : 0,
                  transform: visibleItems.includes(index) ? 'translateX(0)' : 'translateX(-20px)',
                  transition: 'opacity 0.4s ease, transform 0.4s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px',
                  marginBottom: '5px',
                  cursor: 'pointer',
                  borderRadius: '6px',
                  ...(isActive ? getHoverStyle(item.name, true) : { color: '#03275eff' })
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    Object.assign(e.currentTarget.style, getHoverStyle(item.name, false), {
                      transition: 'all 0.3s ease'
                    });
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    Object.assign(e.currentTarget.style, {
                      transform: 'translateX(0)',
                      backgroundColor: 'transparent',
                      color: '#03275eff',
                      transition: 'all 0.3s ease'
                    });
                  }
                }}
              >
                <span className="menu-icon me-3" style={{ color: isActive ? '#fff' : '#03275eff' }}>
                  {item.icon}
                </span>
                <span className="menu-text" style={{ color: isActive ? '#fff' : '#03275eff' }}>
                  {item.name}
                </span>
              </Nav.Link>
            );
          })}
        </Nav>
      </Offcanvas.Body>
    </Offcanvas>
  );
};

export default Sidebar;
