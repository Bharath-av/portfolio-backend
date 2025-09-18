const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

mongoose.set('strictQuery', false);

// ✅ MongoDB Atlas connection (clean, no warnings)
mongoose.connect(
  'mongodb+srv://avbharath_db_user:bharath7094@project1.pnysjn9.mongodb.net/portfolioDB?retryWrites=true&w=majority&appName=project1'
)
.then(() => console.log('✅ MongoDB Atlas connected'))
.catch((err) => console.error('❌ MongoDB Atlas connection error:', err));

app.use(cors());
app.use(express.json());

// MongoDB Schema
const ContactModel = mongoose.model('Contact', {
  name: String,
  email: String,
  subject: String
});

// Router for CRUD operation
app.post('/contact', async (req, res) => {
  try {
    const newContact = new ContactModel(req.body);
    await newContact.save();
    res.json(newContact);
  } catch (err) {
    res.status(500).json({ error: 'Failed to save' });
  }
});

// Start server
app.listen(3000, () => {
  console.log('🚀 Server is running on port 3000');
});
