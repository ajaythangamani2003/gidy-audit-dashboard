const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
  actor: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    required: true,
  },

  action: {
    type: String,
    required: true,
  },

  resource: {
    type: String,
    required: true,
  },

  resourceType: {
    type: String,
    required: true,
  },

  ipAddress: {
    type: String,
    required: true,
  },

  region: {
    type: String,
    required: true,
  },

  severity: {
    type: String,
    enum: ["LOW", "MEDIUM", "HIGH", "CRITICAL"],
    required: true,
  },

  status: {
    type: String,
    enum: ["Resolved", "Unresolved"],
    default: "Unresolved",
  },

  timestamp: {
    type: Date,
    required: true,
  },
});

module.exports = mongoose.model("Log", logSchema);