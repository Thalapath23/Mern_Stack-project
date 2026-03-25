const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

const PORT = 5000;
const MONGO_URI = 'mongodb://127.0.0.1:27017/cinematique'; // change if you use Atlas

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose
  .connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const reviewSchema = new mongoose.Schema(
  {
    movieTitle: { type: String, required: true },
    reviewerName: { type: String, required: true },
    genre: { type: String, required: true },
    releaseYear: { type: Number, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    reviewText: { type: String, required: true }
  },
  { timestamps: true }
);

const Review = mongoose.model('Review', reviewSchema);

app.post('/api/reviews', async (req, res) => {
  try {
    const review = new Review(req.body);
    const saved = await review.save();
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: 'Invalid data', details: err.message });
  }
});

app.get('/api/reviews', async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 });
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
