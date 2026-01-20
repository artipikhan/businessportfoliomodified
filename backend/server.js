const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data file path
const dataFile = path.join(__dirname, 'data', 'submissions.json');

// Ensure data file exists
function initializeDataFile() {
  const dataDir = path.dirname(dataFile);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (!fs.existsSync(dataFile)) {
    fs.writeFileSync(dataFile, JSON.stringify([], null, 2));
  }
}

// Read submissions from file
function readSubmissions() {
  try {
    const data = fs.readFileSync(dataFile, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.log('Error reading submissions:', error);
    return [];
  }
}

// Write submissions to file
function writeSubmissions(submissions) {
  try {
    fs.writeFileSync(dataFile, JSON.stringify(submissions, null, 2));
    return true;
  } catch (error) {
    console.log('Error writing submissions:', error);
    return false;
  }
}

// Routes
app.get('/api/submissions', (req, res) => {
  const submissions = readSubmissions();
  res.json(submissions);
});

app.post('/api/submissions', (req, res) => {
  const { name, email, subject, message, timestamp } = req.body;

  // Validation
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  // Create submission object
  const submission = {
    id: Date.now(),
    name,
    email,
    subject,
    message,
    timestamp,
    createdAt: new Date().toISOString()
  };

  // Read existing submissions
  const submissions = readSubmissions();

  // Add new submission
  submissions.push(submission);

  // Write back to file
  if (writeSubmissions(submissions)) {
    res.status(201).json(submission);
  } else {
    res.status(500).json({ error: 'Failed to save submission' });
  }
});

app.delete('/api/submissions/:id', (req, res) => {
  const submissionId = parseInt(req.params.id);
  const submissions = readSubmissions();
  const filtered = submissions.filter(sub => sub.id !== submissionId);

  if (filtered.length < submissions.length) {
    if (writeSubmissions(filtered)) {
      res.json({ message: 'Submission deleted successfully' });
    } else {
      res.status(500).json({ error: 'Failed to delete submission' });
    }
  } else {
    res.status(404).json({ error: 'Submission not found' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running' });
});

// Initialize and start server
initializeDataFile();
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Submissions are stored in: ' + dataFile);
});
