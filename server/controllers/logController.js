const csv = require("csvtojson");
const Log = require("../models/Log");

exports.uploadLogs = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file uploaded",
      });
    }

    const logs = await csv().fromFile(req.file.path);

    if (logs.length === 0) {
    return res.status(400).json({
      success: false,
      message: "CSV file is empty or invalid.",
    });
  }

    await Log.insertMany(logs);

    res.status(201).json({
      success: true,
      totalRecords: logs.length,
      message: "Logs uploaded successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getLogs = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const search = req.query.search || "";
    const severity = req.query.severity || "";
    const sort = req.query.sort || "desc";

    const query = {};

    if (search) {
      query.$or = [
        { actor: { $regex: search, $options: "i" } },
        { action: { $regex: search, $options: "i" } },
        { resource: { $regex: search, $options: "i" } }
      ];
    }

    if (severity) {
      query.severity = severity;
    }

    const logs = await Log.find(query)
      .sort({ timestamp: sort === "asc" ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Log.countDocuments(query);

    res.json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      logs,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.getSummary = async (req, res) => {
  try {
    const total = await Log.countDocuments();

    const low = await Log.countDocuments({ severity: "LOW" });
    const medium = await Log.countDocuments({ severity: "MEDIUM" });
    const high = await Log.countDocuments({ severity: "HIGH" });
    const critical = await Log.countDocuments({ severity: "CRITICAL" });

    res.json({
      total,
      low,
      medium,
      high,
      critical,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};