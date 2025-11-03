import express from 'express';
import { initiateSTKPush } from '../daraja/stkPush.js';
import callback from '../daraja/callback.js';
const router = express.Router();

router.post('/stkpush', async (req, res) => {
  const { phone, amount } = req.body;
  try {
    const result = await initiateSTKPush(phone, amount);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.use('/callback', callback);

export default router;
