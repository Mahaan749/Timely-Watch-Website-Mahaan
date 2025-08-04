// Sample data for testing the API

// Sample Products
const sampleProducts = [
  {
    _id: '13',
    name: 'Series Classical -42 mm Men Watch',
    category: "Men's Watch",
    style: 'Classical',
    color: 'Silver',
    price: 8990,
    image: '/Images/product13.jpg',
    description: 'Classic men\'s watch with 42mm case.',
    case: { size: '42', material: 'Stainless Steel', shape: 'Round', back: 'Solid' },
    band: { material: 'Stainless Steel', type: 'Bracelet', color: 'Silver', clasp: 'Oysterlock' }
  },
  {
    _id: '1',
    name: 'Series Astamangal(Blue) -42 mm Men Watch',
    category: "Men's Watch",
    style: 'Astamangal',
    color: 'Blue',
    price: 11990,
    image: '/Images/product1.jpg',
    description: 'Astamangal blue men\'s watch with 42mm case.',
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
    category: "Men's Watch",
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
    category: "Men's Watch",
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
    category: "Men's Watch",
    style: 'Mandala',
    color: 'Silver',
    price: 5990,
    image: '/Images/product4.jpg',
    description: 'Mandala Ganesh 42mm men\'s watch.',
    case: { size: '42', material: 'Stainless Steel', shape: 'Round', back: 'Solid' },
    band: { material: 'Stainless Steel', type: 'Bracelet', color: 'Silver', clasp: 'Oysterlock' }
  },
  {
    name: "Luxury Chronograph Watch",
    category: "Luxury",
    style: "Chronograph",
    color: "Silver",
    price: 2500,
    image: "/Images/product1.jpg",
    description: "Premium luxury chronograph watch with leather strap"
  },
  {
    name: "Sport Digital Watch",
    category: "Sport",
    style: "Digital",
    color: "Black",
    price: 150,
    image: "/Images/product2.jpg",
    description: "Water-resistant sport watch with multiple functions"
  },
  {
    name: "Casual Analog Watch",
    category: "Casual",
    style: "Analog",
    color: "Brown",
    price: 89,
    image: "/Images/product3.jpg",
    description: "Comfortable casual watch perfect for everyday wear"
  },
  {
    name: "Smart Fitness Watch",
    category: "Smart",
    style: "Smart",
    color: "Blue",
    price: 299,
    image: "/Images/product4.jpg",
    description: "Advanced smartwatch with health tracking features"
  }
];

// Sample User Registration
const sampleUserRegistration = {
  username: "testuser",
  email: "test@example.com",
  password: "password123"
};

// Sample User Login
const sampleUserLogin = {
  email: "test@example.com",
  password: "password123"
};

// Sample Order
const sampleOrder = {
  products: [
    {
      product: "PRODUCT_ID_HERE", // Replace with actual product ID
      quantity: 1
    }
  ],
  shippingAddress: {
    street: "123 Main St",
    city: "New York",
    state: "NY",
    zipCode: "10001",
    country: "USA"
  },
  paymentMethod: "Cash on Delivery"
};

// Sample Feedback
const sampleFeedback = {
  productId: "PRODUCT_ID_HERE", // Replace with actual product ID
  rating: 5,
  comment: "Excellent watch! Great quality and fast delivery."
};

module.exports = {
  sampleProducts,
  sampleUserRegistration,
  sampleUserLogin,
  sampleOrder,
  sampleFeedback
}; 