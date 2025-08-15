const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
let payments = [
  { id: 1, desc: 'Cuota 1', amount: 100, status: 'Pendiente' },
  { id: 2, desc: 'Cuota 2', amount: 100, status: 'Pendiente' }
];
app.get('/pending', (req, res) => res.json(payments));
app.post('/pay', (req, res) => {
  const p = payments.find(x => x.id === req.body.id);
  if (p) {
    p.status = 'Pagado';
    res.json({ status: 'ok' });
  } else {
    res.status(404).json({ error: 'not found' });
  }
});
app.listen(4002, () => console.log('Payments service running'));
