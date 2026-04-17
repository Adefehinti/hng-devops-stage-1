const express = require('express');
const app = express();
const PORT = 3000;

// GET /
app.get('/', (req, res) => {
  res.status(200).json({ message: 'API is running' });
});

// GET /health
app.get('/health', (req, res) => {
  res.status(200).json({ message: 'healthy' });
});

// GET /me
app.get('/me', (req, res) => {
  res.status(200).json({
    name: 'Adefehinti Oyinyimika',
    email: 'Oyinyimikaa@gmail.com',
    github: 'https://github.com/Adefehinti'
  });
});

app.listen(PORT, () => {
  console.log(`API running on port ${PORT}`);
});
