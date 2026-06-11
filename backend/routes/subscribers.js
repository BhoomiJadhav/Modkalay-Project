import express from 'express';
import Subscriber from '../models/Subscriber.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

router.post('/subscribe', async (req, res) => {
  try {
    const { email, name } = req.body;
    if (!email) return res.status(400).json({ message: 'Email is required' });

    const existing = await Subscriber.findOne({ email: email.toLowerCase() });
    if (existing) {
      if (!existing.active) {
        existing.active = true;
        existing.name = name || existing.name;
        await existing.save();
        return res.json({ message: 'Welcome back! You are subscribed again.', subscriber: existing });
      }
      return res.status(200).json({ message: 'You are already subscribed!', subscriber: existing });
    }

    const subscriber = await Subscriber.create({ email, name });
    res.status(201).json({ message: 'Subscribed successfully!', subscriber });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const subscribers = await Subscriber.find({ active: true }).sort({ subscribedAt: -1 });
    res.json(subscribers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const subscriber = await Subscriber.findByIdAndDelete(req.params.id);
    if (!subscriber) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Unsubscribed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
