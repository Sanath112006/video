require('dotenv').config();
const express = require('express');
const http = require('http');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const { Server } = require('socket.io');
const annotationsRouter = require('./routes/annotations');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 7000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/video_annotations';

mongoose.connect(MONGODB_URI).then(() => {
  console.log('Connected to MongoDB');
}).catch(err => {
  console.error('MongoDB connection error:', err.message);
});

app.use('/api/annotations', annotationsRouter);

// attach io to app so routes can emit
app.set('io', io);

io.on('connection', (socket) => {
  console.log('socket connected', socket.id);

  // join a room per videoId to scope events
  socket.on('join:video', (videoId) => {
    socket.join(videoId);
    console.log('socket', socket.id, 'joined', videoId);
  });

  socket.on('leave:video', (videoId) => {
    socket.leave(videoId);
    console.log('socket', socket.id, 'left', videoId);
  });

  socket.on('disconnect', () => {
    console.log('socket disconnected', socket.id);
  });
});

server.listen(PORT, () => console.log('Server listening on port', PORT));
