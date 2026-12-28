import { useState, useEffect } from "react";

// Week 9 portfolio: shows the total number of employees from the REST API
function EmpCount() {
  const [total, setTotal] = useState(null);
  const [error, setError] = useState("");

  const loadCount = async () => {
    try {
      const response = await fetch("/api/persons/count");
      if (!response.ok) throw new Error("The server returned " + response.status);
      const data = await response.json();
      setTotal(data.totalDocuments);
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to load the employee count");
    }
  };

  // The empty array means this runs once, when the page opens
  useEffect(() => {
    loadCount();
  }, []);

  return (
    <div>
      <h2>Employee Count</h2>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {!error && total === null && <p>Loading...</p>}
      {!error && total !== null && <p>Total employees: <b>{total}</b></p>}
      <button type="button" onClick={loadCount}>Refresh</button>
    </div>
  );
}

export default EmpCount;
