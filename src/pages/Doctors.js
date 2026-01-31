import React, { useEffect, useState } from "react";
import {
  Card,
  Table,
  Button,
  Badge,
  Alert,
  Modal,
  Form,
} from "react-bootstrap";
import { api } from "../services/api";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [error, setError] = useState("");

  const [show, setShow] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    specialty: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      const response = await api.get("/doctors");
      setDoctors(response.data);
    } catch {
      setError("Error loading doctors");
    }
  };

  const openCreateModal = () => {
    setEditingId(null);
    setFormData({
      name: "",
      specialty: "",
      email: "",
      phone: "",
    });
    setShow(true);
  };

  const openEditModal = (doctor) => {
    setEditingId(doctor.id);
    setFormData({
      name: doctor.name || "",
      specialty: doctor.specialty || "",
      email: doctor.email || "",
      phone: doctor.phone || "",
    });
    setShow(true);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/doctors/${editingId}`, formData);
      } else {
        await api.post("/doctors", formData);
      }

      setShow(false);
      loadDoctors();
    } catch {
      setError("Error saving doctor");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this doctor?")) {
      return;
    }

    try {
      await api.delete(`/doctors/${id}`);
      loadDoctors();
    } catch {
      setError("Error deleting doctor");
    }
  };

  return (
    <>
      <Card className="shadow-sm border-0">
        <Card.Body>
          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4 className="mb-0 fw-bold">
              Doctors <Badge bg="success">{doctors.length}</Badge>
            </h4>

            <Button variant="success" onClick={openCreateModal}>
              + Add Doctor
            </Button>
          </div>

          {error && <Alert variant="danger">{error}</Alert>}

          {/* TABLE */}
          <Table responsive hover className="align-middle">
            <thead className="table-light">
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Specialty</th>
                <th>Email</th>
                <th>Phone</th>
                <th className="text-end">Actions</th>
              </tr>
            </thead>

            <tbody>
              {doctors.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center text-muted py-4">
                    No doctors registered
                  </td>
                </tr>
              ) : (
                doctors.map((d) => (
                  <tr key={d.id}>
                    <td>{d.id}</td>
                    <td className="fw-semibold">{d.name}</td>
                    <td>{d.specialty || "-"}</td>
                    <td>{d.email || "-"}</td>
                    <td>{d.phone || "-"}</td>
                    <td className="text-end">
                      <Button
                        size="sm"
                        variant="outline-success"
                        className="me-2"
                        onClick={() => openEditModal(d)}
                      >
                        Edit
                      </Button>

                      <Button
                        size="sm"
                        variant="outline-danger"
                        onClick={() => handleDelete(d.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>

      {/* MODAL */}
      <Modal show={show} onHide={() => setShow(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>
            {editingId ? "Edit Doctor" : "Add Doctor"}
          </Modal.Title>
        </Modal.Header>

        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>
              <Form.Control
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Specialty</Form.Label>
              <Form.Control
                name="specialty"
                value={formData.specialty}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone</Form.Label>
              <Form.Control
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </Form.Group>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShow(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="success">
              {editingId ? "Update" : "Save"}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  );
}

export default Doctors;
