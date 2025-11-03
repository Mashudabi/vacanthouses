import express from 'express';
const router = express.Router();

router.post('/callback', (req, res) => {
  console.log('Payment Callback Received:', req.body);
  // Update DB booking status here
  res.status(200).send('OK');
});

export default router;
