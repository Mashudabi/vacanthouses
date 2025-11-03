import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mpesaRoutes from './routes/mpesaRoutes.js';
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// routes
app.use('/api/mpesa', mpesaRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
