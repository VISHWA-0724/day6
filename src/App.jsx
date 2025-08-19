import { useState } from "react";
import "./index.css"; // keep the styles

// Employee Card Component
function EmployeeCard({ name, role, photo, onDelete }) {
  return (
    <div className="card">
      <img src={photo || "https://via.placeholder.com/100"} alt={name} />
      <h3>{name}</h3>
      <p>{role}</p>
      <button className="delete-btn" onClick={onDelete}>
        Delete
      </button>
    </div>
  );
}

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: "", role: "", photo: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.role) {
      alert("Name and Role are required!");
      return;
    }
    setEmployees([...employees, { ...form }]);
    setForm({ name: "", role: "", photo: "" });
  };

  const deleteEmployee = (index) => {
    setEmployees(employees.filter((_, i) => i !== index));
  };

  return (
    <div>
      <nav className="nav">Employee Directory</nav>
      <div className="container">
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Employee Name"
          />
          <input
            type="text"
            name="role"
            value={form.role}
            onChange={handleChange}
            placeholder="Role"
          />
          <input
            type="text"
            name="photo"
            value={form.photo}
            onChange={handleChange}
            placeholder="Photo URL (optional)"
          />
          <button type="submit">Add Employee</button>
        </form>

        <div className="employee-list">
          {employees.map((emp, index) => (
            <EmployeeCard
              key={index}
              name={emp.name}
              role={emp.role}
              photo={emp.photo}
              onDelete={() => deleteEmployee(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}