import express from 'express';
import { query } from '../db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const { q, city, district, type } = req.query;
  const filters = [];
  const values = [];

  if (q) {
    values.push(`%${q.toLowerCase()}%`);
    filters.push(`(LOWER(city) ILIKE $${values.length} OR LOWER(district) ILIKE $${values.length} OR LOWER(landmark) ILIKE $${values.length} OR LOWER(title) ILIKE $${values.length})`);
  }

  if (city) {
    values.push(city.toLowerCase());
    filters.push(`LOWER(city) = $${values.length}`);
  }

  if (district) {
    values.push(district.toLowerCase());
    filters.push(`LOWER(district) = $${values.length}`);
  }

  if (type) {
    const typeKey = type.toLowerCase();
    if (typeKey === 'top rated') {
      filters.push('rating >= 4.7');
    } else if (typeKey === 'budget-friendly') {
      filters.push('price <= 60');
    } else {
      values.push(typeKey);
      filters.push(`LOWER(type) = $${values.length}`);
    }
  }

  const whereClause = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
  const sql = `SELECT * FROM listings ${whereClause} ORDER BY price ASC LIMIT 60`;

  const result = await query(sql, values);
  res.json({ listings: result.rows });
});

router.get('/:id', async (req, res) => {
  const result = await query('SELECT * FROM listings WHERE id = $1', [req.params.id]);
  const listing = result.rows[0];
  if (!listing) return res.status(404).json({ error: 'Listing not found.' });
  res.json({ listing });
});

export default router;
