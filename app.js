import express from 'express';

const app = express();

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'app is running',
  });
});

export default app;
