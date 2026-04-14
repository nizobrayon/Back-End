import express from 'express';
import cors from 'cors';

import plantRoutes from './src/routes/plantRoutes.js';
import typeRoutes from './src/routes/typeRoutes.js'

const app1 = express();
app1.use(cors());
app1.use(express.json());

app1.use('/tipos', typeRoutes);




const app = express();

app.use(cors());
app.use(express.json());

app.use('/plants', plantRoutes);

export default {app, app1};