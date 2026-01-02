import type { Review } from '../generated/prisma/client';
import { prisma } from '../lib/prisma';
import dayjs from 'dayjs';
export const reviewsRepository = {
   async getReviews(productId: string, limit?: number): Promise<Review[]> {
      const reviews = await prisma.review.findMany({
         where: { productId },
         orderBy: { createdAt: 'desc' },
         take: limit,
      });
      return reviews;
   },
   async storeReviewSummary(productId: string, summary: string) {
      const now = new Date();
      const expiresAt = dayjs().add(7, 'days').toDate();
      const data = {
         content: summary,
         productId,
         expiresAt,
         generatedAt: now,
      };
      await prisma.summary.upsert({
         where: { productId },
         create: data,
         update: data,
      });
   },
   async getSummary(productId: string): Promise<string | null> {
      const summary = await prisma.summary.findFirst({
         where: {
            AND: [{ productId }, { expiresAt: { gt: new Date() } }],
         },
      });
      return summary ? summary.content : null;
   },
};
