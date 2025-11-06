const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'bookings.json');

app.use(cors());
app.use(express.json());

// Ensure data file exists
function ensureDataFile() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([]), 'utf8');
  }
}

// Simple validation helper
function validateBooking(b) {
  if (!b) return false;
  if (!b.name || typeof b.name !== 'string') return false;
  if (!b.email || typeof b.email !== 'string') return false;
  return true;
}

app.post('/api/bookings', (req, res) => {
  const booking = req.body;
  if (!validateBooking(booking)) {
    return res.status(400).json({ ok: false, error: 'Invalid booking payload' });
  }

  ensureDataFile();

  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const list = JSON.parse(raw || '[]');
    const entry = Object.assign({}, booking, { id: Date.now(), createdAt: new Date().toISOString() });
    list.push(entry);
    fs.writeFileSync(DATA_FILE, JSON.stringify(list, null, 2), 'utf8');
    return res.json({ ok: true, booking: entry });
  } catch (err) {
    console.error('Failed to save booking', err);
    return res.status(500).json({ ok: false, error: 'Failed to save booking' });
  }
});

app.get('/api/bookings', (req, res) => {
  ensureDataFile();
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const list = JSON.parse(raw || '[]');
    return res.json({ ok: true, bookings: list });
  } catch (err) {
    console.error('Failed to read bookings', err);
    return res.status(500).json({ ok: false, error: 'Failed to read bookings' });
  }
});

app.listen(PORT, () => {
  console.log(`Booking server listening on http://localhost:${PORT}`);
});
