const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Mock database for products
const products = [
  {
    id: 1,
    name: "Maglia AC Milan 2024",
    price: 89.99,
    category: "maglie",
    team: "AC Milan",
    image: "/images/milan-jersey.jpg",
    description: "Maglia ufficiale AC Milan stagione 2024/25",
    inStock: true,
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Scarpe da Calcio Nike Mercurial",
    price: 199.99,
    category: "scarpe",
    team: null,
    image: "/images/nike-mercurial.jpg",
    description: "Scarpe da calcio professionali Nike Mercurial Vapor",
    inStock: true,
    sizes: ["39", "40", "41", "42", "43", "44", "45"]
  },
  {
    id: 3,
    name: "Pallone Ufficiale Serie A",
    price: 29.99,
    category: "accessori",
    team: null,
    image: "/images/serie-a-ball.jpg",
    description: "Pallone ufficiale della Serie A italiana",
    inStock: true,
    sizes: ["Taglia 5"]
  },
  {
    id: 4,
    name: "Maglia Juventus 2024",
    price: 94.99,
    category: "maglie",
    team: "Juventus",
    image: "/images/juventus-jersey.jpg",
    description: "Maglia ufficiale Juventus stagione 2024/25",
    inStock: true,
    sizes: ["S", "M", "L", "XL", "XXL"]
  },
  {
    id: 5,
    name: "Sciarpa Inter Milano",
    price: 19.99,
    category: "accessori",
    team: "Inter Milano",
    image: "/images/inter-scarf.jpg",
    description: "Sciarpa ufficiale dell'Inter Milano",
    inStock: true,
    sizes: ["Unica"]
  },
  {
    id: 6,
    name: "Guanti da Portiere Adidas",
    price: 49.99,
    category: "accessori",
    team: null,
    image: "/images/adidas-gloves.jpg",
    description: "Guanti professionali da portiere Adidas",
    inStock: true,
    sizes: ["7", "8", "9", "10", "11"]
  }
];

// Mock users database with demo user
let users = [
  {
    id: 1,
    email: 'demo@footballportal.com',
    password: 'demo123',
    name: 'Demo User',
    createdAt: new Date('2024-01-01')
  }
];
let cartItems = [];

// Routes

// Get all products
app.get('/api/products', (req, res) => {
  const { category, team, search } = req.query;
  let filteredProducts = products;

  if (category) {
    filteredProducts = filteredProducts.filter(p => p.category === category);
  }
  
  if (team) {
    filteredProducts = filteredProducts.filter(p => p.team === team);
  }
  
  if (search) {
    filteredProducts = filteredProducts.filter(p => 
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(filteredProducts);
});

// Get single product
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: 'Prodotto non trovato' });
  }
  res.json(product);
});

// Get categories
app.get('/api/categories', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

// Get teams
app.get('/api/teams', (req, res) => {
  const teams = [...new Set(products.filter(p => p.team).map(p => p.team))];
  res.json(teams);
});

// User registration
app.post('/api/auth/register', (req, res) => {
  const { email, password, name } = req.body;
  
  // Check if user already exists
  const existingUser = users.find(u => u.email === email);
  if (existingUser) {
    return res.status(400).json({ message: 'Utente già registrato' });
  }
  
  // Create new user
  const newUser = {
    id: users.length + 1,
    email,
    password, // In production, hash this password
    name,
    createdAt: new Date()
  };
  
  users.push(newUser);
  
  res.status(201).json({ 
    message: 'Utente registrato con successo',
    user: { id: newUser.id, email: newUser.email, name: newUser.name }
  });
});

// User login
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ message: 'Credenziali non valide' });
  }
  
  res.json({ 
    message: 'Login effettuato con successo',
    user: { id: user.id, email: user.email, name: user.name }
  });
});

// Cart operations
app.get('/api/cart/:userId', (req, res) => {
  const userCart = cartItems.filter(item => item.userId === parseInt(req.params.userId));
  res.json(userCart);
});

app.post('/api/cart', (req, res) => {
  const { userId, productId, quantity, size } = req.body;
  
  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: 'Prodotto non trovato' });
  }
  
  const existingItem = cartItems.find(item => 
    item.userId === userId && item.productId === productId && item.size === size
  );
  
  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cartItems.push({
      id: cartItems.length + 1,
      userId,
      productId,
      quantity,
      size,
      addedAt: new Date()
    });
  }
  
  res.json({ message: 'Prodotto aggiunto al carrello' });
});

app.delete('/api/cart/:id', (req, res) => {
  const itemIndex = cartItems.findIndex(item => item.id === parseInt(req.params.id));
  if (itemIndex === -1) {
    return res.status(404).json({ message: 'Elemento del carrello non trovato' });
  }
  
  cartItems.splice(itemIndex, 1);
  res.json({ message: 'Elemento rimosso dal carrello' });
});

// Order placement (mock)
app.post('/api/orders', (req, res) => {
  const { userId, items, total, shippingAddress } = req.body;
  
  // Mock order processing
  const order = {
    id: Math.floor(Math.random() * 10000),
    userId,
    items,
    total,
    shippingAddress,
    status: 'confermato',
    createdAt: new Date()
  };
  
  // Clear user's cart
  cartItems = cartItems.filter(item => item.userId !== userId);
  
  res.json({ 
    message: 'Ordine effettuato con successo',
    order
  });
});

// Serve React app in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`⚽ Football Portal API ready!`);
});
