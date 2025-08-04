const { connectDB } = require('./config/db');
const { User, Product } = require('./models');
const bcrypt = require('bcryptjs');

const products = [
  {
    id: '9',
    name: 'Customizable Watch - Classic',
    category: 'Casual',
    style: 'Classic',
    color: 'Black',
    price: 5990,
    image: '/Images/product9.jpg',
    description: 'Customizable classic, 40mm, stainless steel, solid back, black leather strap with buckle clasp',
    caseSize: '40',
    caseMaterial: 'Stainless Steel',
    caseShape: 'Round',
    caseBack: 'Solid',
    bandMaterial: 'Leather',
    bandType: 'Strap',
    bandColor: 'Black',
    bandClasp: 'Buckle',
    inStock: true
  },
  {
    id: '3',
    name: 'Series Kasthamandap -42 mm Watch',
    category: "Men's Watch",
    style: 'Kasthamandap',
    color: 'Brown',
    price: 6990,
    image: '/Images/product3.jpg',
    description: 'Kasthamandap 42mm men\'s watch with polished wood case and strap',
    caseSize: '42',
    caseMaterial: 'Polished Wood',
    caseShape: 'Round',
    caseBack: 'Snap-on',
    bandMaterial: 'Polished Wood',
    bandType: 'Strap',
    bandColor: 'Brown',
    bandClasp: 'Buckle',
    inStock: true
  },
  {
    id: '13',
    name: 'Series Classical -42 mm Men Watch',
    category: "Men's Watch",
    style: 'Classical',
    color: 'Silver',
    price: 8990,
    image: '/Images/product13.jpg',
    description: 'Classic men\'s watch with 42mm case and stainless steel bracelet',
    caseSize: '42',
    caseMaterial: 'Stainless Steel',
    caseShape: 'Round',
    caseBack: 'Solid',
    bandMaterial: 'Stainless Steel',
    bandType: 'Bracelet',
    bandColor: 'Silver',
    bandClasp: 'Oysterlock',
    inStock: true
  },
  {
    id: '1',
    name: 'Series Astamangal(Blue) -42 mm Men Watch',
    category: "Men's Watch",
    style: 'Astamangal',
    color: 'Blue',
    price: 11990,
    image: '/Images/product1.jpg',
    description: 'Astamangal blue men\'s watch with 42mm case and blue stainless steel bracelet',
    caseSize: '42',
    caseMaterial: 'Stainless Steel',
    caseShape: 'Round',
    caseBack: 'Solid',
    bandMaterial: 'Stainless Steel',
    bandType: 'Bracelet',
    bandColor: 'Blue',
    bandClasp: 'Oysterlock',
    inStock: true
  },
  {
    id: '15',
    name: 'Series Black -42 mm Unisex Watch',
    category: 'Unisex Watch',
    style: 'Black',
    color: 'Black',
    price: 8990,
    image: '/Images/product15.jpg',
    description: 'Black unisex watch with 42mm case and black stainless steel bracelet',
    caseSize: '42',
    caseMaterial: 'Stainless Steel',
    caseShape: 'Round',
    caseBack: 'Solid',
    bandMaterial: 'Stainless Steel',
    bandType: 'Bracelet',
    bandColor: 'Black',
    bandClasp: 'Oysterlock',
    inStock: true
  },
  {
    id: '16',
    name: 'Series Mandala (Om Namah Shivaya) -36 mm Watch',
    category: "Men's Watch",
    style: 'Mandala',
    color: 'Gold',
    price: 8990,
    image: '/Images/product16.jpg',
    description: 'Mandala Om Namah Shivaya 36mm watch with gold case and bracelet',
    caseSize: '36',
    caseMaterial: 'Gold',
    caseShape: 'Round',
    caseBack: 'Solid',
    bandMaterial: 'Gold',
    bandType: 'Bracelet',
    bandColor: 'Gold',
    bandClasp: 'Butterfly',
    inStock: true
  },
  {
    id: '4',
    name: 'Series Mandala(Ganesh) -42 mm Watch',
    category: "Men's Watch",
    style: 'Mandala',
    color: 'Silver',
    price: 5990,
    image: '/Images/product4.jpg',
    description: 'Mandala Ganesh 42mm men\'s watch with silver stainless steel bracelet',
    caseSize: '42',
    caseMaterial: 'Stainless Steel',
    caseShape: 'Round',
    caseBack: 'Solid',
    bandMaterial: 'Stainless Steel',
    bandType: 'Bracelet',
    bandColor: 'Silver',
    bandClasp: 'Oysterlock',
    inStock: true
  },
  {
    id: '2',
    name: 'Luxury Chronograph Watch',
    category: 'Luxury',
    style: 'Chronograph',
    color: 'Silver',
    price: 2500,
    image: '/Images/product2.jpg',
    description: 'Premium luxury chronograph watch with leather strap',
    caseSize: '42',
    caseMaterial: 'Stainless Steel',
    caseShape: 'Round',
    caseBack: 'Solid',
    bandMaterial: 'Leather',
    bandType: 'Strap',
    bandColor: 'Brown',
    bandClasp: 'Buckle',
    inStock: true
  },
  {
    id: '5',
    name: 'Sport Digital Watch',
    category: 'Sport',
    style: 'Digital',
    color: 'Black',
    price: 150,
    image: '/Images/product5.jpg',
    description: 'Water-resistant sport watch with multiple functions',
    caseSize: '40',
    caseMaterial: 'Plastic',
    caseShape: 'Round',
    caseBack: 'Snap-on',
    bandMaterial: 'Silicone',
    bandType: 'Strap',
    bandColor: 'Black',
    bandClasp: 'Buckle',
    inStock: true
  },
  {
    id: '6',
    name: 'Casual Analog Watch',
    category: 'Casual',
    style: 'Analog',
    color: 'Brown',
    price: 89,
    image: '/Images/product6.jpg',
    description: 'Comfortable casual watch perfect for everyday wear',
    caseSize: '38',
    caseMaterial: 'Stainless Steel',
    caseShape: 'Round',
    caseBack: 'Snap-on',
    bandMaterial: 'Leather',
    bandType: 'Strap',
    bandColor: 'Brown',
    bandClasp: 'Buckle',
    inStock: true
  },
  {
    id: '7',
    name: 'Smart Fitness Watch',
    category: 'Smart',
    style: 'Smart',
    color: 'Blue',
    price: 299,
    image: '/Images/product7.jpg',
    description: 'Advanced smartwatch with health tracking features',
    caseSize: '44',
    caseMaterial: 'Aluminum',
    caseShape: 'Round',
    caseBack: 'Snap-on',
    bandMaterial: 'Silicone',
    bandType: 'Strap',
    bandColor: 'Blue',
    bandClasp: 'Buckle',
    inStock: true
  },
  {
    id: '8',
    name: 'Digital Watch - Smart',
    category: 'Smart',
    style: 'Digital',
    color: 'Black',
    price: 199,
    image: '/Images/product8.jpg',
    description: 'Modern digital smartwatch with digital display',
    caseSize: '42',
    caseMaterial: 'Plastic',
    caseShape: 'Round',
    caseBack: 'Snap-on',
    bandMaterial: 'Silicone',
    bandType: 'Strap',
    bandColor: 'Black',
    bandClasp: 'Buckle',
    inStock: true
  },
  {
    id: '10',
    name: 'Customizable Watch - Sport',
    category: 'Sport',
    style: 'Sport',
    color: 'Red',
    price: 7990,
    image: '/Images/product10.jpg',
    description: 'Customizable sport watch with red silicone strap',
    caseSize: '44',
    caseMaterial: 'Stainless Steel',
    caseShape: 'Round',
    caseBack: 'Solid',
    bandMaterial: 'Silicone',
    bandType: 'Strap',
    bandColor: 'Red',
    bandClasp: 'Buckle',
    inStock: true
  },
  {
    id: '11',
    name: 'Customizable Watch - Elegant',
    category: 'Luxury',
    style: 'Elegant',
    color: 'Gold',
    price: 15990,
    image: '/Images/product11.jpg',
    description: 'Customizable elegant watch with gold case and leather strap',
    caseSize: '40',
    caseMaterial: 'Gold',
    caseShape: 'Round',
    caseBack: 'Solid',
    bandMaterial: 'Leather',
    bandType: 'Strap',
    bandColor: 'Brown',
    bandClasp: 'Buckle',
    inStock: true
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    // Create admin user
    const adminExists = await User.findOne({
      where: { email: 'admin@admin.com' }
    });
    
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('Admin@12345', salt);
      
      await User.create({
        username: 'admin',
        email: 'admin@admin.com',
        password: hashedPassword,
        role: 'admin'
      });
      console.log('Admin user created successfully');
    } else {
      console.log('Admin user already exists');
    }
    
    // Create products
    for (const product of products) {
      const existingProduct = await Product.findByPk(product.id);
      if (!existingProduct) {
        await Product.create(product);
        console.log(`Product ${product.name} created successfully`);
      } else {
        console.log(`Product ${product.name} already exists`);
      }
    }
    
    console.log('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase(); 