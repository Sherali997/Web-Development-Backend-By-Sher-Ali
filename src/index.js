const express = require('express');
const app = express();
const port = 3002;

const tasksRouter = require('./routes/tasks');

// REQUIRED middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get('/', (req, res) => {
  res.send('Task Management API is running!');
});

app.use('/tasks', tasksRouter);

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', uptime: process.uptime() });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
