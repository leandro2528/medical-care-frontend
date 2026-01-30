import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

function Dashboard() {
  return (
    <Container className="mt-4">
      <h1>Dashboard</h1>
      <Row className="mt-4">
        <Col md={4}>
          <Card bg="primary" text="white">
            <Card.Body>
              <Card.Title>Patients</Card.Title>
              <Card.Text>12 registered</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card bg="success" text="white">
            <Card.Body>
              <Card.Title>Doctors</Card.Title>
              <Card.Text>4 registered</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card bg="warning" text="white">
            <Card.Body>
              <Card.Title>Appointments</Card.Title>
              <Card.Text>8 today</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default Dashboard;
