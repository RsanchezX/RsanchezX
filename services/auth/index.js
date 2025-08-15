const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
let user = { username: 'admin', password: '1234', photo: '' };
app.post('/login', (req, res) => {
  const { username, password } = req.body;
  if (username === user.username && password === user.password) {
    res.json({ token: 'ok' });
  } else {
    res.status(401).json({ error: 'invalid' });
  }
});
app.get('/info', (req, res) => {
  res.json({ username: user.username, photo: user.photo });
});
app.post('/photo', (req, res) => {
  user.photo = req.body.img;
  res.json({ status: 'ok' });
});
app.listen(4000, () => console.log('Auth service running'));
