// // Patients.js
// import React from 'react';

// function Patients() {
//   return (
//     <div>
//       <h1>Doctors</h1>
//       <p>List of all registered patients will appear here.</p>
//     </div>
//   );
// }

// export default Patients;

import React, { useEffect, useState } from "react";
import axios from "axios";

function Doctors() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/doctors")
      .then(res => setDoctors(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Doctors</h2>
      <ul>
        {doctors.map(d => (
          <li key={d.id}>{d.name} - {d.specialty}</li>
        ))}
      </ul>
    </div>
  );
}

export default Doctors;