import express from 'express';
import { getTestData } from './methods/test.js';

const app = express();
const port = 3000;

app.use(express.json());

app.get('/test', getTestData);

app.listen(port, () => {
    console.log(`Listening on port ${port}`);
})