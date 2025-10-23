const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Connect to MongoDB Atlas
mongoose.connect(
  "mongodb+srv://jaiakashv_db_user:VcHc8QESjyJLDSFE@cluster0.kmpytdo.mongodb.net/twineDB?retryWrites=true&w=majority&appName=Cluster0",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  }
)
.then(() => console.log("✅ Connected to MongoDB Atlas"))
.catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Define Schema & Model
const twineSchema = new mongoose.Schema({
  twine: String,
  spec: String,
  colour: String,
  weight: String,
  date: String,
});

const Twine = mongoose.model("twines", twineSchema);

// ✅ CRUD Routes

// Create
app.post("/create", async (req, res) => {
  try {
    const newTwine = new Twine(req.body);
    await newTwine.save();
    res.status(201).json({ message: "Twine created successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read All
app.get("/read", async (req, res) => {
  try {
    const data = await Twine.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update
app.put("/update/:id", async (req, res) => {
  try {
    await Twine.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Twine updated successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete
app.delete("/delete/:id", async (req, res) => {
  try {
    await Twine.findByIdAndDelete(req.params.id);
    res.json({ message: "Twine deleted successfully!" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Start Server
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
