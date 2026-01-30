import React, { useEffect, useState } from 'react';
import { api } from '../services/api';

function Patients() {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    api.get('/patients')
      .then(res => setPatients(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h1>Pacientes</h1>
      <ul>
        {patients.map(p => (
          <li key={p.id}>{p.name} - {p.phone}</li>
        ))}
      </ul>
    </div>
  );
}

export default Patients;
