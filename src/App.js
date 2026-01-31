import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Navbar, Nav, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

import Dashboard from './pages/Dashboard';
import Patients from './pages/Patients';
import Doctors from './pages/Doctors';

function App() {
  return (
    <Router>
      {/* NAVBAR */}
      <Navbar
        expand="lg"
        variant="dark"
        style={{
          background: 'linear-gradient(135deg, #0d6efd, #084298)',
          boxShadow: '0 4px 15px rgba(0,0,0,.2)'
        }}
      >
        <Container>
          <Navbar.Brand className="fw-bold">
            Medical Care
          </Navbar.Brand>

          <Navbar.Toggle />
          <Navbar.Collapse>
            <Nav className="ms-auto gap-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-link px-3 rounded-pill ${isActive ? 'bg-light text-primary fw-bold' : 'text-white'}`
                }
              >
                Dashboard
              </NavLink>

              <NavLink
                to="/patients"
                className={({ isActive }) =>
                  `nav-link px-3 rounded-pill ${isActive ? 'bg-light text-primary fw-bold' : 'text-white'}`
                }
              >
                Patients
              </NavLink>

              <NavLink
                to="/doctors"
                className={({ isActive }) =>
                  `nav-link px-3 rounded-pill ${isActive ? 'bg-light text-primary fw-bold' : 'text-white'}`
                }
              >
                Doctors
              </NavLink>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* CONTEÚDO */}
      <Container className="mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/doctors" element={<Doctors />} />
        </Routes>
      </Container>
    </Router>
  );
}

export default App;
