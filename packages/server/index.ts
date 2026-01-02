import express, { type Request, type Response } from 'express';
import dotenv from 'dotenv';
import chatRoutes from './routes/chatRoutes.ts';
import reviewsRoutes from './routes/reviews.ts';

dotenv.config();

const app = express();
app.use(express.json());

const port = process.env.PORT || 3000;

app.use(chatRoutes);
app.use(reviewsRoutes);

app.get('/', (req: Request, res: Response) => {
   res.send('Hello world!');
});

app.get('/api/hello', (req: Request, res: Response) => {
   res.json({ message: 'hello world' });
});

app.listen(port, () => {
   console.log(`Server is running on http://localhost:${3000}`);
});
