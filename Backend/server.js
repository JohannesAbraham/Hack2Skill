import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';

import storyGenRoute from './routes/storyGen.js';
import imageGenRoute from './routes/imageGen.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/page1', storyGenRoute);
app.use('/imageGen', imageGenRoute);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});