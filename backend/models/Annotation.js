const mongoose = require('mongoose');

const AnnotationSchema = new mongoose.Schema({
  videoId: { type: String, required: true, index: true },
  author: { type: String, default: 'anonymous' },
  text: { type: String, required: true },
  timestamp: { type: Number, required: true }, // seconds
  tag: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Annotation', AnnotationSchema);
