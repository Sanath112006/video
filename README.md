# Video Annotation Tool — MEAN Stack (Collaborative)

This is a minimal MEAN stack scaffold for a collaborative video annotation tool.

Stack:
- MongoDB (Mongoose)
- Express + Node.js
- Angular (frontend)
- Socket.io for real-time collaboration

Features included in scaffold:
- Play video by URL
- Create timestamped annotations (text + tag)
- Real-time updates via Socket.io
- REST API to fetch and save annotations

How to run (development):
1. Start MongoDB locally or set MONGODB_URI in backend/.env
2. Start backend:
   - cd backend
   - npm install
   - npm run dev
3. Start frontend (Angular):
   - cd frontend
   - npm install
   - npm run start

Notes:
- This scaffold is minimal and intended as a starting point.
- Add authentication, input validation, production build steps, and security hardening for production use.
