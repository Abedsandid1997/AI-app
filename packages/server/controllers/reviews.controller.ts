import type { Request, Response } from 'express';
import { reviewsRepository } from '../repositories/reviews.repository';
import { reviewService } from '../services/review.service';
import { productRepository } from '../repositories/product.repository';

export const reviewsController = {
   async getReviews(req: Request, res: Response) {
      const productId = req.params.id;
      if (!productId)
         return res.status(400).json({ error: 'Invalid product ID.' });

      const existingProduct = await productRepository.getProductById(productId);
      if (!existingProduct)
         return res.status(404).json({ error: 'Product not found' });
      const reviews = await reviewsRepository.getReviews(productId);
      const summary = await reviewsRepository.getSummary(productId);
      res.status(200).json({ summary, reviews });
   },

   async summarizeReviews(req: Request, res: Response) {
      const productId = req.params.id;
      if (!productId)
         return res.status(400).json({ error: 'Invalid product ID.' });
      const existingProduct = await productRepository.getProductById(productId);
      if (!existingProduct)
         return res.status(404).json({ error: 'Product not found' });
      const existingReviews = await reviewsRepository.getReviews(productId, 1);
      if (existingReviews.length === 0)
         return res
            .status(400)
            .json({ error: 'No reviews found for this product.' });
      const summary = await reviewService.summarizeReviews(productId);
      res.status(200).json({ summary });
   },
};
