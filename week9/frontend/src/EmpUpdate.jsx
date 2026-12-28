import { useState } from "react";

const emptyForm = { gender: "", salary: "" };

function UpdateEmployees() {
  const [formData, setFormData] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/persons/update-salary", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        const data = await response.json();
        setMessage(`Matched ${data.matchedCount} record(s), updated ${data.modifiedCount} record(s)`);
        setFormData(emptyForm);
      } else {
        setMessage("Update failed");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to server");
    }
  };

  return (
    <form onSubmit={handleUpdate}>
      <h2>Update Employee Salaries</h2>
      <input name="gender" placeholder="Enter Gender" value={formData.gender} onChange={handleChange} required />
      <br /><br />
      <input name="salary" type="number" placeholder="Enter New Salary" value={formData.salary} onChange={handleChange} required />
      <br /><br />
      <button type="submit">Update Salaries</button>
      <p>{message}</p>
    </form>
  );
}

export default UpdateEmployees;
