javascript
const mongoose = require('mongoose');

const CaseSchema = new mongoose.Schema({
  caseId: { type: String, required: true, unique: true },
  patientName: { type: String, required: true },
  caseName: { type: String, required: true },
  creationDate: { type: Date, default: Date.now },
  requiredMm: { type: Number, required: true },
  mmPerTenDays: { type: Number, required: true },
  initialStruts: [Number],
  adjustmentTable: [[Number]],
  createdBy: { type: String }
});

module.exports = mongoose.model('Case', CaseSchema);