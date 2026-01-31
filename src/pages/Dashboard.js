import React from 'react';
import { Row, Col, Card, Button } from 'react-bootstrap';
import { FaUserInjured, FaUserMd, FaChartLine } from 'react-icons/fa';

function Dashboard() {
  return (
    <div>
      {/* TÍTULO */}
      <div className="mb-4">
        <h2 className="fw-bold">Dashboard</h2>
        <p className="text-muted">
          Overview of medical system activity
        </p>
      </div>

      {/* CARDS PRINCIPAIS */}
      <Row className="g-4">
        {/* PATIENTS */}
        <Col md={4}>
          <Card className="shadow border-0 h-100 dashboard-card patients-card">
            <Card.Body className="text-white">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-uppercase">Patients</h6>
                  <h2 className="fw-bold">—</h2>
                  <p className="mb-0">Registered patients</p>
                </div>
                <FaUserInjured size={40} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* DOCTORS */}
        <Col md={4}>
          <Card className="shadow border-0 h-100 dashboard-card doctors-card">
            <Card.Body className="text-white">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-uppercase">Doctors</h6>
                  <h2 className="fw-bold">—</h2>
                  <p className="mb-0">Medical staff</p>
                </div>
                <FaUserMd size={40} />
              </div>
            </Card.Body>
          </Card>
        </Col>

        {/* REPORTS */}
        <Col md={4}>
          <Card className="shadow border-0 h-100 dashboard-card reports-card">
            <Card.Body className="text-white">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="text-uppercase">Reports</h6>
                  <h2 className="fw-bold">—</h2>
                  <p className="mb-0">System insights</p>
                </div>
                <FaChartLine size={40} />
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* SEÇÃO INFERIOR */}
      <Row className="mt-5">
        <Col md={12}>
          <Card className="shadow-sm border-0">
            <Card.Body>
              <h5 className="fw-bold mb-3">Welcome 👋</h5>
              <p className="text-muted">
                This dashboard provides a quick overview of patients,
                doctors and overall system activity.
              </p>

              <Button variant="primary" className="me-2">
                View Patients
              </Button>
              <Button variant="outline-secondary">
                View Doctors
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}

export default Dashboard;
