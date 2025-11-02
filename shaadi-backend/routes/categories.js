const express = require('express');
const router = express.Router();

//Sample category data
const categories = [
  { id: 1, name: 'Banquets', image: '/shared/banquet.jpeg', description: 'Book elegant banquets for weddings & events.', category:'banquet' },
  { id: 2, name: 'Catering', image: '/shared/catering.jpeg', description: 'Delicious catering services for every occasion.', category:'catering' },
  { id: 3, name: 'Event Planning', image: '/shared/eventplanner.jpeg', description: 'Make your events unforgettable.', category:'event' },
  { id: 4, name: 'Restaurants', image: '/shared/restaurant.jpeg', description: 'Reserve restaurants for parties & dining.', category:'restaurant' },
  { id: 5, name: 'Halwais', image: '/shared/halwaiOrder.jpg', description: 'Order sweets & snacks from famous halwais.', category: 'halwai' },
  { id: 6, name: 'Tent Rentals', image: '/shared/tent.jpeg', description: 'Get stylish tents & decor for events.', category: 'tent' },
  { id: 7, name: 'Lawns', image: '/shared/lawn.jpeg', description: 'Book spacious lawns for weddings & family-gatherings.', category: 'lawn' }
];

// GET /api/categories
router.get('/', (req,res) => {
	res.json(categories);
});

module.exports = router;