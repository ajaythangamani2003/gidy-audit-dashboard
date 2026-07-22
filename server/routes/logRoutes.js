const express = require("express");
const router = express.Router();

const upload = require("../middleware/upload");

const {
  uploadLogs,
  getLogs,
  getSummary,
} = require("../controllers/logController");

router.post("/upload", upload.single("file"), uploadLogs);

router.get("/", getLogs);

router.get("/summary", getSummary);

module.exports = router;