import { reviewsRepository } from '../repositories/reviews.repository';
import { llmClient } from '../llm/client';
import template from '../prompts/summarize-reviews.txt';

export const reviewService = {
   async summarizeReviews(producId: string): Promise<string> {
      const now = new Date();
      const existingSummary = await reviewsRepository.getSummary(producId);
      if (existingSummary) return existingSummary;
      const reviews = await reviewsRepository.getReviews(producId, 10);
      const joinedReviews = reviews.map((r) => r.content).join('\n\n');
      const prompt = template.replace('{{REVIEWS}}', joinedReviews);
      const { text: summary } = await llmClient.generetaText({ prompt });
      await reviewsRepository.storeReviewSummary(producId, summary);

      return summary;
   },
};
