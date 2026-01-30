import React from 'react';
import { Container, Table, Button } from 'react-bootstrap';

function Patients() {
  const patients = [
    { id: 1, name: "John Doe", age: 34 },
    { id: 2, name: "Jane Smith", age: 28 },
    { id: 3, name: "Mike Johnson", age: 45 }
  ];

  return (
    <Container className="mt-4">
      <h1>Patients</h1>
      <Button variant="primary" className="mb-3">Add Patient</Button>
      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id}>
              <td>{patient.id}</td>
              <td>{patient.name}</td>
              <td>{patient.age}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
}

export default Patients;
