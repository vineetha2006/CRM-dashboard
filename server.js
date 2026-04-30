const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/crm")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log("❌ DB Error:", err));

// Schema
const leadSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },

  source: String,
  notes: String,
  status: {
    type: String,
    enum: ["new", "contacted", "converted"],
    default: "new"
  },
  
});

const Lead = mongoose.model("Lead", leadSchema);

// Test Route
app.get("/", (req, res) => {
  res.send("API is working 🚀");
});


// ✅ CREATE LEAD
app.post("/leads", async (req, res) => {
  try {
    const { name, email, source, notes } = req.body; // ✅ include notes

    if (!name || !email) {
      return res.status(400).json({ error: "Name & Email required" });
    }

    const newLead = new Lead({ name, email, source, notes }); // ✅ add notes

    await newLead.save();
    res.status(201).json(newLead);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
});


// ✅ GET ALL LEADS
app.get("/leads", async (req, res) => {
  try {
    const leads = await Lead.find().sort({ _id: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: "Fetch failed" });
  }
});


// ✅ UPDATE STATUS
app.put("/leads/:id", async (req, res) => {
  try {
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedLead);
  } catch (err) {
    res.status(500).json({ error: "Update failed" });
  }
});


// ✅ DELETE LEAD
app.delete("/leads/:id", async (req, res) => {
  try {
    await Lead.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Delete failed" });
  }
});


// Server
app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});