
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {

  // ✅ Hooks MUST be inside component
  const [leads, setLeads] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    source: "",
    notes: ""
  });
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");

  // ✅ Fetch Leads
  const fetchLeads = async () => {
    try {
      const res = await axios.get("http://localhost:5000/leads");
      setLeads(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  // ✅ Add Lead
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email) {
      alert("Name & Email required");
      return;
    }

    try {
      await axios.post("http://localhost:5000/leads", form);
      setForm({ name: "", email: "", source: "", notes: "" });
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Update Status
  const updateStatus = async (id, status) => {
    try {
      await axios.put(`http://localhost:5000/leads/${id}`, { status });
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Delete
  const deleteLead = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/leads/${id}`);
      fetchLeads();
    } catch (err) {
      console.error(err);
    }
  };
const totalLeads = leads.length;
const contacted = leads.filter(l => l.status === "contacted").length;
const converted = leads.filter(l => l.status === "converted").length;

 return (
  <div className="app">
    <h1><center> CRM Dashboard</center></h1>
    <h2><center>Client Lead Management </center></h2>
    {/* SEARCH + FILTER */}
    <div className="report">
  <div className="box">
    <h3>Total</h3>
    <p>{totalLeads}</p>
  </div>

  <div className="box">
    <h3>Contacted</h3>
    <p>{contacted}</p>
  </div>

  <div className="box">
    <h3>Converted</h3>
    <p>{converted}</p>
  </div>
</div>
  
    <div className="top-bar">
      <input
        placeholder="Search..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <select onChange={(e) => setFilter(e.target.value)}>
        <option value="">All</option>
        <option value="new">New</option>
        <option value="contacted">Contacted</option>
        <option value="converted">Converted</option>
      </select>
    </div>

    {/* FORM */}
    <form className="form-bar" onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={form.name}
        onChange={(e) =>
          setForm({ ...form, name: e.target.value })
        }
      />

      <input
        placeholder="Email"
        value={form.email}
        onChange={(e) =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        placeholder="Source"
        value={form.source}
        onChange={(e) =>
          setForm({ ...form, source: e.target.value })
        }
      />
      <textarea
  placeholder="Notes"
  value={form.notes}
  onChange={(e) =>
    setForm({ ...form, notes: e.target.value })
  }
/>

      <button type="submit">➕ Add</button>
    </form>

    {/* CARD VIEW */}
    <div className="card-grid">
      {leads
        .filter((lead) =>
          lead.name.toLowerCase().includes(search.toLowerCase())
        )
        .filter((lead) =>
          filter ? lead.status === filter : true
        )
        .map((lead) => (
          <div className="card" key={lead._id}>
            <h3>{lead.name}</h3>
            <p>{lead.email}</p>
            <p>Source: {lead.source}</p>
            <p>Notes: {lead.notes || "No notes"}</p>
            <span className={`status ${lead.status}`}>
              {lead.status}
            </span>

            <div className="actions">
              <button onClick={() => updateStatus(lead._id, "contacted")}>
                📞contacted
              </button>

              <button onClick={() => updateStatus(lead._id, "converted")}>
                ✅converted
              </button>

              <button onClick={() => deleteLead(lead._id)}>
                🗑delete
              </button>
            </div>
          </div>
        ))}
    </div>
  </div>

);
}

export default App;