import React from 'react';
import { Container, Table, Button } from 'react-bootstrap';

function Doctors() {
  const doctors = [
    { id: 1, name: "Dr. House", specialty: "Diagnostics" },
    { id: 2, name: "Dr. Grey", specialty: "Surgery" },
    { id: 3, name: "Dr. Strange", specialty: "Neurology" }
  ];

  return (
    <Container className="mt-4">
      <h1>Doctors</h1>
      <Button variant="success" className="mb-3">Add Doctor</Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Specialty</th>
          </tr>
        </thead>
        <tbody>
          {doctors.map((doctor) => (
            <tr key={doctor.id}>
              <td>{doctor.id}</td>
              <td>{doctor.name}</td>
              <td>{doctor.specialty}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default Doctors;
