import express from 'express';
import { query } from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  const result = await query(
    `SELECT l.* FROM listings l
     JOIN saved_listings s ON l.id = s.listing_id
     WHERE s.user_id = $1
     ORDER BY s.created_at DESC`,
    [req.user.id]
  );
  res.json({ saved: result.rows });
});

router.post('/', async (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  const { listingId } = req.body;
  if (!listingId) return res.status(400).json({ error: 'listingId is required.' });

  try {
    await query('INSERT INTO saved_listings (user_id, listing_id) VALUES ($1, $2) ON CONFLICT DO NOTHING', [req.user.id, listingId]);
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Could not save listing.' });
  }
});

router.delete('/:listingId', async (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'Unauthorized' });
  const { listingId } = req.params;
  await query('DELETE FROM saved_listings WHERE user_id = $1 AND listing_id = $2', [req.user.id, listingId]);
  res.json({ success: true });
});

export default router;
