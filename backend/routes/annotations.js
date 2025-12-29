const express = require('express');
const router = express.Router();
const Annotation = require('../models/Annotation');

// Get annotations for a video
router.get('/:videoId', async (req, res) => {
  try {
    const anns = await Annotation.find({ videoId: req.params.videoId }).sort({ timestamp: 1 });
    res.json(anns);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Create annotation
router.post('/', async (req, res) => {
  try {
    const { videoId, author, text, timestamp, tag } = req.body;
    const a = new Annotation({ videoId, author, text, timestamp, tag });
    await a.save();
    // emit via socket (attached to req.app.get('io') in server.js)
    const io = req.app.get('io');
    if (io) io.to(videoId).emit('annotation:created', a);
    res.status(201).json(a);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
