require('dotenv').config();
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the "public" directory
app.use(express.static(path.join(__dirname, 'public')));

// Mock JSON data
const mockUsers = [
  { id: 1, name: 'Alice', role: 'Developer' },
  { id: 2, name: 'Bob', role: 'Designer' }
];

const mockProjects = [
  { id: 101, name: 'Website Redesign', status: 'In Progress' },
  { id: 102, name: 'Mobile App', status: 'Planning' }
];

const mockReports = [
  { id: 1001, title: 'Q1 Sales', url: '/reports/q1' },
  { id: 1002, title: 'User Analytics', url: '/reports/analytics' }
];

const mockStatus = {
  status: 'Online',
  appName: process.env.APP_NAME || 'API Dashboard',
  version: process.env.APP_VERSION || '1.0.0',
  environment: process.env.APP_ENV || process.env.NODE_ENV || 'staging',
  apiUrl: process.env.API_URL || 'http://localhost:3000/api'
};

// API Routes
app.get('/api/users', (req, res) => {
  res.json(mockUsers);
});

app.get('/api/projects', (req, res) => {
  res.json(mockProjects);
});

app.get('/api/reports', (req, res) => {
  res.json(mockReports);
});

app.get('/api/admin/status', (req, res) => {
  res.json({
    ...mockStatus,
    uptime: process.uptime()
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
