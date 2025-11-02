// routes/vendors.js
const express = require('express');
const router = express.Router();

// Sample data for vendors
const vendors = [
  {
    id: 1,
    name: 'Star Tents & Decor',
    category: 'tent',
    image: '/shared/halwai.jpeg',
    location: 'Lucknow',
    rating: 4.5,
    startingPrice: 25000,
  },
  { 
    id:2, 
    name: "Subhash Caterers", 
    category: "Catering", 
    image: "/shared/catering.jpeg",
    location: 'Lucknow',
    rating: 4.0,
    startingPrice: 30000,
  },
  { 
    id:3,  
    name: "Kandhari Tents", 
    category: "Tent", 
    image: "/shared/tent.jpeg",
    location: 'Lucknow',
    rating: 4.5,
    startingPrice: 25000,
  },
  { 
    id:4,  
    name: "Royal Tents", 
    category: "Tent", 
    image: "/shared/tent.jpeg",
    location: 'Lucknow',
    rating: 4.5,
    startingPrice: 25000,
  },
  { 
    id:5,  
    name: "Brijwasi Banquets", 
    category: "Banquet", 
    image: "/shared/banquet.jpeg", 
    location: 'Lucknow',
    rating: 3.5,
    startingPrice: 125000,
  },
  { 
    id:6,  
    name: "OP Lawn", 
    category: "Lawn", 
    image: "/shared/tent.jpeg",
    location: 'Lucknow',
    rating: 5.0,
    startingPrice: 90000,
  },
  { 
    id:7,  
    name: "Kandhari Caterers", 
    category: "Catering",   
    image: "/shared/catering2.jpg",
    location: 'Lucknow',
    rating: 3.5,
    startingPrice: 250000, 
  },
  { 
    id:8,  
    name: "Alam Events", 
    category: "Banquet", 
    image: "/shared/restaurant.jpeg", 
    location: 'Lucknow',
    rating: 4.6,
    startingPrice: 240000,
  },
  { 
    id:9,  
    name: "Shamshu Halwai", 
    category: "Halwai",   
    image: "/shared/catering2.jpg", 
    location: 'Lucknow',
    rating: 4.0,
    startingPrice: 30000,
  },
  { 
    id:10,  
    name: "PoshnPouf", 
    category: "Restaurant", 
    image: "/shared/restaurant.jpeg", 
    location: 'Lucknow',
    rating: 4.5,
    startingPrice: 25000,
  },
  {
    id: 11,
    name: 'Blend Tents & Decor',
    category: 'tent',
    image: '/shared/halwai.jpeg',
    location: 'Lucknow',
    rating: 3.5,
    startingPrice: 125000,
  },
  { 
    id:12, 
    name: "Rajlaxmi Caterers", 
    category: "Catering", 
    image: "/shared/catering.jpeg",
    location: 'Lucknow',
    rating: 4.0,
    startingPrice: 30000
  },
  { 
    id:13,  
    name: "New Kandhari Tents", 
    category: "Tent", 
    image: "/shared/tent.jpeg",
    location: 'Lucknow',
    rating: 4.6,
    startingPrice: 240000,
  },
  { 
    id:14,  
    name: "Bengal Tents", 
    category: "Tent", 
    image: "/shared/tent.jpeg",
    location: 'Lucknow',
    rating: 3.5,
    startingPrice: 125000,
  },
  { 
    id:15,  
    name: "JK Banquets", 
    category: "Banquet", 
    image: "/shared/banquet.jpeg", 
    location: 'Lucknow',
    rating: 4.5,
    startingPrice: 25000,
  },
  { 
    id:16,  
    name: "Geeta Lawn", 
    category: "Lawn", 
    image: "/shared/tent.jpeg",
    location: 'Lucknow',
    rating: 3.5,
    startingPrice: 125000,
  },
  { 
    id:17,  
    name: "Tiwari Caterers", 
    category: "Catering",   
    image: "/shared/catering2.jpg",
    location: 'Lucknow',
    rating: 4.0,
    startingPrice: 30000,
  },
  { 
    id:18,  
    name: "Raj n Sweets", 
    category: "Restaurant", 
    image: "/shared/restaurant.jpeg",
    location: 'Lucknow',
    rating: 4.2,
    startingPrice: 230000,
  },
  { 
    id:19,  
    name: "Sharma Caterers", 
    category: "Catering",   
    image: "/shared/catering2.jpg",
    location: 'Lucknow',
    rating: 4.5,
    startingPrice: 130000, 
  },
  { 
    id:20,  
    name: "PoshnPouf", 
    category: "Catering", 
    image: "/shared/catering2.jpg",
    location: 'Lucknow',
    rating: 4.5,
    startingPrice: 25000, 
  },
  { 
    id:21,  
    name: "PoshnPouf", 
    category: "Event", 
    image: "/shared/event_decor1.jpg",
    location: 'Lucknow',
    rating: 4.5,
    startingPrice: 25000, 
  },
  { 
    id:22,  
    name: "Briwasi Decor", 
    category: "Event", 
    image: "/shared/event_decor3.jpg",
    location: 'Lucknow',
    rating: 4.5,
    startingPrice: 25000, 
  }
  // Add more vendor objects as needed
];

// Route to get all vendors
router.get('/', (req, res) => {
  res.json(vendors);
});

// Route to get vendors by category
router.get('/category/:category', (req, res) => {
  const category = req.params.category.toLowerCase();
  const filteredVendors = vendors.filter(
    (vendor) => vendor.category.toLowerCase() === category
  );
  res.json(filteredVendors);
});

//New ROUTE to get a vendor by ID
router.get('/:category/:vendorId', async(req,res) => {
  const { category, vendorId } =req.params
  const vendor = await vendors.find((v) => v.id === parseInt(vendorId))

  if(!vendor) {
    return res.status(404).json({ message: 'Vendor not found' })
  }

  res.json(vendor)
})

module.exports = router;
