import express from 'express';
import cors from 'cors';

import plantRoutes from './src/routes/plantRoutes.js';
import typesRoutes from './src/routes/typeRoutes.js';
import userRoutes from './src/routes/userRoutes.js';

const app = express();

app.use(cors());

app.use(express.json());

app.use('/plants', plantRoutes);

app.use('/types', typesRoutes);

app.use('/user', userRoutes);

export default app;