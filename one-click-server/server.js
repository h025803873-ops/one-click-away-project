require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;
const CORRECT_CODE = '0257';

const MONGO_URI = process.env.MONGO_URI;
// ===== מנהלת =====
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_TOKEN = process.env.ADMIN_TOKEN;

if (!ADMIN_PASSWORD || !ADMIN_TOKEN) {
  console.warn('⚠️ ADMIN_PASSWORD או ADMIN_TOKEN חסרים במשתני הסביבה');
}

// מודל הזמנה ב-Mongo
const inviteSchema = new mongoose.Schema({
  code: String,
  recipientLabel: String,
  durationSeconds: Number,
  createdAt: { type: Date, default: Date.now },
});
const Invite = mongoose.model('Invite', inviteSchema);

// בדיקת טוקן מנהלת
function requireAdmin(req, res, next) {
  if (req.headers.authorization === `Bearer ${ADMIN_TOKEN}`) return next();
  res.status(401).json({ error: 'unauthorized' });
}

const scoreSchema = new mongoose.Schema({
  playerName: String,
  success: Boolean,
  solveSeconds: Number,
  filesLostPercent: Number,
  wrongAttempts: Number,
  hintsUsed: { type: Number, default: 0 },
});
const Score = mongoose.model('Score', scoreSchema);

async function seedIfEmpty() {
  const count = await Score.countDocuments();
  if (count === 0) {
    await Score.insertMany([
      { playerName: 'דנה',  success: true,  solveSeconds: 23, filesLostPercent: 0.15, wrongAttempts: 0 },
      { playerName: 'מיכל', success: true,  solveSeconds: 31, filesLostPercent: 0.25, wrongAttempts: 1 },
      { playerName: 'רות',  success: false, solveSeconds: 59, filesLostPercent: 1.0,  wrongAttempts: 3 },
    ]);
    console.log('🌱 Seeded initial scores');
  }
}

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    return seedIfEmpty();
  })
  .catch((err) => console.error('❌ MongoDB error:', err.message));

const INVITES = {
  abc123: {
    id: 'abc123',
    coordinatorName: 'רכזת הפרקטיקום',
    messageText: 'לאור שינויים במועדים, יש לעבור על הקובץ עוד היום.',
    recipientLabel: 'חברה 1',
    durationSeconds: 59,
    createdAt: new Date().toISOString(),
    opened: false,
  },
};

function toScore(s) {
  return {
    id: s._id,
    playerName: s.playerName,
    success: s.success,
    solveSeconds: s.solveSeconds,
    filesLostPercent: s.filesLostPercent,
    wrongAttempts: s.wrongAttempts,
    hintsUsed: s.hintsUsed,
  };
}

function compareScores(a, b) {
  if (a.success !== b.success) return a.success ? -1 : 1;
  if (a.solveSeconds !== b.solveSeconds) return a.solveSeconds - b.solveSeconds;
  return a.filesLostPercent - b.filesLostPercent;
}
// כל ההזמנות שנוצרו (מוגן) – בשביל לוח הניהול
app.get('/api/invites', requireAdmin, async (req, res) => {
  const invites = await Invite.find().sort({ createdAt: -1 });
  res.json(
    invites.map((inv) => ({
      id: inv.code,
      recipientLabel: inv.recipientLabel,
      durationSeconds: inv.durationSeconds,
      createdAt: inv.createdAt,
    })),
  );
});
app.get('/api/invites/:id', async (req, res) => {
  if (INVITES[req.params.id]) return res.json(INVITES[req.params.id]);

  const found = await Invite.findOne({ code: req.params.id });
  if (found) {
    return res.json({
      id: found.code,
      coordinatorName: 'רכזת הפרקטיקום',
      messageText: 'לאור שינויים במועדים, יש לעבור על הקובץ עוד היום.',
      recipientLabel: found.recipientLabel || 'חברה',
      durationSeconds: found.durationSeconds || 59,
      createdAt: found.createdAt,
      opened: false,
    });
  }
  res.status(404).json({ error: 'not found' });
});

app.get('/api/scores', async (req, res) => {
  const scores = await Score.find();
  const top = scores.map(toScore).sort(compareScores).slice(0, 10);
  res.json(top);
});

app.post('/api/scores', async (req, res) => {
  const { playerName, success, solveSeconds, filesLostPercent, wrongAttempts } = req.body;
  const created = await Score.create({ playerName, success, solveSeconds, filesLostPercent, wrongAttempts });
  res.status(201).json(toScore(created));
});

app.post('/api/verify', (req, res) => {
  const { code } = req.body;
  res.json({ success: code === CORRECT_CODE });
});
// התחברות מנהלת
app.post('/api/admin/login', (req, res) => {
  const { password } = req.body;
  if (password === ADMIN_PASSWORD) return res.json({ token: ADMIN_TOKEN });
  res.status(401).json({ error: 'wrong password' });
});

// יצירת הזמנה חדשה (מוגן!)
app.post('/api/invites', requireAdmin, async (req, res) => {
  const { recipientLabel, durationSeconds } = req.body;
  const code = Math.random().toString(36).substring(2, 8);
  const invite = await Invite.create({ code, recipientLabel, durationSeconds });
  res.status(201).json({
    id: invite.code,
    recipientLabel: invite.recipientLabel,
    durationSeconds: invite.durationSeconds,
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});