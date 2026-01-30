import React, { useState } from "react";
import { Table, Button, Form, Row, Col, Card } from "react-bootstrap";

function Patients() {
  // Mock inicial de pacientes
  const [patients, setPatients] = useState([
    { id: 1, name: "John Doe", email: "john@example.com", birth_date: "1989-05-12" },
    { id: 2, name: "Jane Smith", email: "jane@example.com", birth_date: "1995-09-20" },
  ]);

  const [formVisible, setFormVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    birth_date: ""
  });

  // Atualiza os valores do formulário
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Adiciona novo paciente
  const handleSubmit = (e) => {
    e.preventDefault();
    const newPatient = {
      id: patients.length + 1,
      ...formData
    };
    setPatients([...patients, newPatient]);
    setFormData({ name: "", email: "", birth_date: "" });
    setFormVisible(false);
  };

  return (
    <div>
      <h2>Patients</h2>
      <Button variant={formVisible ? "danger" : "primary"} onClick={() => setFormVisible(!formVisible)}>
        {formVisible ? "Close Form" : "Add Patient"}
      </Button>

      {formVisible && (
        <Card className="mt-3 p-3">
          <Form onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Col>
                <Form.Control
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </Col>
              <Col>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </Col>
              <Col>
                <Form.Control
                  type="date"
                  name="birth_date"
                  value={formData.birth_date}
                  onChange={handleChange}
                  required
                />
              </Col>
            </Row>
            <Button type="submit" variant="success">Add Patient</Button>
          </Form>
        </Card>
      )}

      <Table striped bordered hover responsive className="mt-4">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Birth Date</th>
          </tr>
        </thead>
        <tbody>
          {patients.map(p => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.email}</td>
              <td>{p.birth_date}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export default Patients;
