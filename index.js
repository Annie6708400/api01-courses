const express = require('express');
const cors = require('cors');
require('dotenv').config();

const coursesRouter = require('./routes/courses');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Courses API is running 🎓' });
});

app.use('/courses', coursesRouter);

// Export for Vercel
module.exports = app;

// Start locally only
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3333;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}