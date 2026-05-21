import { query, initDb } from './db.js';

const listings = [
  {
    title: 'Modern Studio, Ba Dinh',
    city: 'Hanoi',
    district: 'Ba Dinh',
    landmark: 'Ho Chi Minh Mausoleum',
    price: 42,
    type: 'Studio',
    description: 'Bright studio near riverside with fast wifi.',
    rating: 4.9,
    bedrooms: 1,
    bathrooms: 1,
    image_url: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'Garden Villa, Tay Ho',
    city: 'Hanoi',
    district: 'Tay Ho',
    landmark: 'West Lake',
    price: 89,
    type: 'House',
    description: 'Large villa with garden access and local charm.',
    rating: 4.7,
    bedrooms: 2,
    bathrooms: 2,
    image_url: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'City View Apt, Hoan Kiem',
    city: 'Hanoi',
    district: 'Hoan Kiem',
    landmark: 'Hoan Kiem Lake',
    price: 55,
    type: 'Apartment',
    description: 'City center apartment with great view.',
    rating: 4.8,
    bedrooms: 1,
    bathrooms: 1,
    image_url: 'https://images.unsplash.com/photo-1472220625704-91e1462799b2?auto=format&fit=crop&w=1200&q=80'
  },
  {
    title: 'Cozy Room, Dong Da',
    city: 'Hanoi',
    district: 'Dong Da',
    landmark: 'Temple of Literature',
    price: 28,
    type: 'Studio',
    description: 'Affordable room close to transit and local markets.',
    rating: 4.6,
    bedrooms: 0,
    bathrooms: 1,
    image_url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80'
  }
];

const main = async () => {
  await initDb();
  for (const listing of listings) {
    await query(
      `INSERT INTO listings (title, city, district, landmark, price, type, description, rating, bedrooms, bathrooms, image_url)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)
       ON CONFLICT DO NOTHING`,
      [
        listing.title,
        listing.city,
        listing.district,
        listing.landmark,
        listing.price,
        listing.type,
        listing.description,
        listing.rating,
        listing.bedrooms,
        listing.bathrooms,
        listing.image_url
      ]
    );
  }
  console.log('Seed complete');
  process.exit(0);
};

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
