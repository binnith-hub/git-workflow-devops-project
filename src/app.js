const express = require('express');

const app = express();

app.get('/', (req, res) => {
    res.send('Hello from nodejs-demo-app! Deployed with Jenkins and Docker.');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/version', (req, res) => {
  res.status(200).json({ version: '1.0.0' });
});
module.exports = app;