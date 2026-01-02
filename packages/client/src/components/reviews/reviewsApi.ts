import axios from 'axios';
import type { Review } from './ReviewList';

export type SummarizeResponse = {
   summary: string;
};

export type ReviewsResponse = {
   summary: string | null;
   reviews: Review[];
};

export const reviewsApi = {
   getReviews(productId: string) {
      return axios
         .get<ReviewsResponse>(`/api/product/reviews/${productId}`)
         .then((res) => res.data);
   },
   summarizeReviews(productId: string) {
      return axios
         .post<SummarizeResponse>(`/api/product/reviews/${productId}/summarize`)
         .then((res) => res.data);
   },
};
