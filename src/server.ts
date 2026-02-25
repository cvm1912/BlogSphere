import express from 'express';
import dotenv from 'dotenv';
import blogRoutes from './routes/blogRoutes';

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Blog routes
app.use('/api/blogs', blogRoutes);

app.get('/', (req, res) => {
  res.send('Welcome to BlogSphere API!');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
