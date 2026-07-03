const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  name: String,
  description: String,
  introducedBy: [String],
  datePublished: Date
}, {
  collection: 'Documents' // ✅ Explicit collection name to match Compass
});

// ✅ This line is essential
module.exports = mongoose.model('Document', documentSchema);
