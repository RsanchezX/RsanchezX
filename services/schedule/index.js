const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
let schedule = [];
app.get('/entries', (req, res) => res.json(schedule));
app.post('/entries', (req, res) => {
  const { day, time, subject } = req.body;
  const existing = schedule.find(e => e.day === day && e.time === time);
  if (existing) {
    existing.subject = subject;
  } else {
    schedule.push({ day, time, subject });
  }
  res.json({ status: 'ok' });
});
app.listen(4001, () => console.log('Schedule service running'));
