const mongoose = require('mongoose');

const ProjectSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  engineerName: { type: String, required: true },
  estimationPrice: { type: String, required: true },
  contact: { type: String, required: true },
  image: { type: String, required: false }
}, { timestamps: true });

module.exports = mongoose.model('Project', ProjectSchema);
