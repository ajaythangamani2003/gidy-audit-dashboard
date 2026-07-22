const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const logRoutes = require("./routes/logRoutes");

const app = express();

// Connect MongoDB
connectDB();

app.use(cors());
app.use(express.json());

app.use("/api/logs", logRoutes);

app.get("/", (req, res) => {
    res.send("GIDY Audit Log API Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});