import express from 'express';
import products from './routes/products.js';
import bookings from './routes/bookings.js';

const app = express();
app.use(express.json({ limit: '20kb' }));
app.use('/api/products', products);
app.use('/api/bookings', bookings);
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ message: 'Terjadi kesalahan di server.' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`API Ceracook di http://localhost:${port}`));
