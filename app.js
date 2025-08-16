const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const levelRoutes = require("./routes/levelRoutes");
const designationRoutes = require("./routes/designationRoutes");
const stateRoutes = require("./routes/stateRoutes");
const districtRoutes = require("./routes/districtRoutes");
const gpRoutes = require("./routes/gpRoutes");
const wardRoutes = require("./routes/wardRoutes");
const contactRoutes = require("./routes/contactRoutes");
const groupRoutes = require("./routes/groupRoutes");
const linkedUserRoutes = require("./routes/linkedUserRoutes");
const teamMasterRoutes = require("./routes/teamMasterRoutes");
const talukRoutes = require("./routes/talukRoutes");
const clientRoutes = require("./routes/clientRoutes");

const app = express();
const port = 3000 || process.env.PORT;

// Middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
    res.send("API is up and running 🚀");
});

app.listen(port, () => {
    console.log(`This app listening on port ${port}`);
});


// routes 

app.use("/api/auth", authRoutes);
app.use("/level", levelRoutes);
app.use("/designation", designationRoutes);
app.use("/state", stateRoutes);
app.use("/district", districtRoutes);
app.use("/gp", gpRoutes);
app.use("/ward", wardRoutes);
app.use("/taluk", talukRoutes);
app.use("/contact", contactRoutes);
app.use("/group", groupRoutes);
app.use("/linked_user", linkedUserRoutes);
app.use("/team_master", teamMasterRoutes);
app.use("/client", clientRoutes);


// Error handler (basic)
app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: "Something broke!" });
});

module.exports = app;
