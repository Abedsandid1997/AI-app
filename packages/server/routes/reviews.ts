import express, { type Request, type Response } from 'express';
import { reviewsRepository } from '../repositories/reviews.repository';
import { reviewsController } from '../controllers/reviews.controller';

const router = express.Router();

router.get('/api/product/reviews/:id', reviewsController.getReviews);

router.post(
   '/api/product/reviews/:id/summarize',
   reviewsController.summarizeReviews
);

export default router;
