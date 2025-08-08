const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://localhost:27017/crudApp')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Mongoose model
const Item = mongoose.model('item', { name: String });

// Default home route
app.get('/', (req, res) => {
  res.send('✅ CRUD API is running. Try GET /items');
});

// Get all items
app.get('/items', (req, res) => {
  Item.find().then(data => res.json(data));
});

// Add new item
app.post('/items', (req, res) => {
  new Item({ name: req.body.name }).save().then(data => res.json(data));
});

// Update item
app.put('/items/:id', (req, res) => {
  Item.findByIdAndUpdate(req.params.id, { name: req.body.name }, { new: true })
    .then(data => res.json(data));
});

// Delete item
app.delete('/items/:id', (req, res) => {
  Item.findByIdAndDelete(req.params.id)
    .then(() => res.json({ success: true }));
});

// Start server
app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});
