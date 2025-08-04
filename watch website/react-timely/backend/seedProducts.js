const mongoose = require('mongoose');
const Product = require('./models/Product');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'your_mongodb_connection_string_here';

// Original watches from old React code, mapped to backend schema and valid categories
const originalProducts = [
  {
    _id: '13',
    name: 'Series Classical -42 mm Men Watch',
    category: 'Luxury',
    style: 'Classic',
    color: 'Brown',
    price: 8990,
    image: '/Images/product13.jpg',
    description: 'Classical, 42mm, stainless steel, solid back, brown leather band.',
    case: { size: '42', material: 'Stainless Steel', shape: 'Round', back: 'Solid' },
    band: { material: 'Stainless Steel', type: 'Bracelet', color: 'Silver', clasp: 'Oysterlock' }
  },
  {
    _id: '1',
    name: 'Series Astamangal(Blue) -42 mm Men Watch',
    category: 'Luxury',
    style: 'Astamangal',
    color: 'Blue',
    price: 11990,
    image: '/Images/product1.jpg',
    description: 'Astamangal blue, 42mm, stainless steel, solid back, blue stainless steel band.',
    case: { size: '42', material: 'Stainless Steel', shape: 'Round', back: 'Solid' },
    band: { material: 'Stainless Steel', type: 'Bracelet', color: 'Blue', clasp: 'Oysterlock' }
  },
  {
    _id: '15',
    name: 'Series Black -42 mm Unisex Watch',
    category: 'Unisex Watch',
    style: 'Black',
    color: 'Black',
    price: 8990,
    image: '/Images/product15.jpg',
    description: 'Black unisex watch with 42mm case.',
    case: { size: '42', material: 'Stainless Steel', shape: 'Round', back: 'Solid' },
    band: { material: 'Stainless Steel', type: 'Bracelet', color: 'Black', clasp: 'Oysterlock' }
  },
  {
    _id: '16',
    name: 'Series Mandala (Om Namah Shivaya) -36 mm Watch',
    category: 'Men\'s Watch',
    style: 'Mandala',
    color: 'Gold',
    price: 8990,
    image: '/Images/product16.jpg',
    description: 'Mandala Om Namah Shivaya 36mm watch.',
    case: { size: '36', material: 'Gold', shape: 'Round', back: 'Solid' },
    band: { material: 'Gold', type: 'Bracelet', color: 'Gold', clasp: 'Butterfly' }
  },
  {
    _id: '3',
    name: 'Series Kasthamandap -42 mm Watch',
    category: 'Men\'s Watch',
    style: 'Kasthamandap',
    color: 'Brown',
    price: 6990,
    image: '/Images/product3.jpg',
    description: 'Kasthamandap 42mm men\'s watch.',
    case: { size: '42', material: 'Polished Wood', shape: 'Round', back: 'Snap-on' },
    band: { material: 'Polished Wood', type: 'Strap', color: 'Brown', clasp: 'Buckle' }
  },
  {
    _id: '4',
    name: 'Series Mandala(Ganesh) -42 mm Watch',
    category: 'Men\'s Watch',
    style: 'Mandala',
    color: 'Silver',
    price: 5990,
    image: '/Images/product4.jpg',
    description: 'Mandala Ganesh 42mm men\'s watch.',
    case: { size: '42', material: 'Stainless Steel', shape: 'Round', back: 'Solid' },
    band: { material: 'Stainless Steel', type: 'Bracelet', color: 'Silver', clasp: 'Oysterlock' }
  },
  {
    name: 'Series Brihaspati -42 mm Women Watch',
    category: 'Luxury',
    style: 'Elegant',
    color: 'Rose Gold',
    price: 11990,
    image: '/Images/product5.jpg',
    description: 'Brihaspati, 42mm, stainless steel, solid back, rose gold leather band.'
  },
  {
    name: 'Series Hiranya - 34mm Lady Watch',
    category: 'Casual',
    style: 'Fashion',
    color: 'Silver',
    price: 10990,
    image: '/Images/product6.jpg',
    description: 'Hiranya, 34mm, stainless steel, solid back, silver leather band.'
  },
  {
    name: 'Series Kasthamandap -36 mm Women Watch',
    category: 'Casual',
    style: 'Traditional',
    color: 'Gold',
    price: 15990,
    image: '/Images/product7.jpg',
    description: 'Kasthamandap, 36mm, stainless steel, solid back, gold leather band.'
  },
  {
    name: 'Series Mandala Ganesh -34mm Women Watch',
    category: 'Casual',
    style: 'Traditional',
    color: 'Rose Gold',
    price: 7990,
    image: '/Images/product8.jpg',
    description: 'Mandala Ganesh, 34mm, stainless steel, solid back, rose gold leather band.'
  },
  {
    name: 'Customizable Watch - Classic',
    category: 'Casual',
    style: 'Classic',
    color: 'Black',
    price: 5990,
    image: '/Images/product9.jpg',
    description: 'Customizable classic, 40mm, stainless steel, solid back, black leather band.'
  },
  {
    name: 'Customizable Watch - Sport',
    category: 'Sport',
    style: 'Sport',
    color: 'Blue',
    price: 5990,
    image: '/Images/product10.jpg',
    description: 'Customizable sport, 40mm, stainless steel, solid back, blue leather band.'
  },
  {
    name: 'Customizable Watch - Elegant',
    category: 'Luxury',
    style: 'Elegant',
    color: 'Silver',
    price: 5990,
    image: '/Images/product11.jpg',
    description: 'Customizable elegant, 40mm, stainless steel, solid back, silver leather band.'
  },
  {
    name: 'Digital Watch - Smart',
    category: 'Smart',
    style: 'Modern',
    color: 'Black',
    price: 6990,
    image: '/Images/product17.png',
    description: 'Digital smart, 40mm, plastic, solid back, black rubber band.'
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    await Product.deleteMany({});
    console.log('Old products removed');

    await Product.insertMany(originalProducts);
    console.log('Original watches restored!');

    process.exit(0);
  } catch (err) {
    console.error('Seeding error:', err);
    process.exit(1);
  }
}

seedProducts(); 