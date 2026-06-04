const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true },
  company: { type: String, required: true },
  location: { type: String, required: true },
  salary: { type: String, required: true },
  type: { type: String, required: true },
  description: { type: String, required: true },
  postedAt: { type: String, required: true },
  match: String,
  experience: String,
  workType: String,
  requirements: [String],
  tags: [String],
  logoLetter: String,
  logoColor: String,
  logoImage: String,
  easyApply: { type: Boolean, default: false },
  urgent: { type: Boolean, default: false }
}, {
  timestamps: true
});

module.exports = mongoose.model('Job', jobSchema);
