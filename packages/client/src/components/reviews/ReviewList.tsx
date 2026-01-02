import StarRating from './StarRating';
import Skeleton from 'react-loading-skeleton';
import { useMutation, useQuery } from '@tanstack/react-query';
import { Button } from '../ui/button';
import { HiOutlineSparkles } from 'react-icons/hi';
import {
   reviewsApi,
   type ReviewsResponse,
   type SummarizeResponse,
} from './reviewsApi';

type Props = {
   productId: string;
};

export type Review = {
   id: string;
   author: string;
   content: string;
   rating: number;
   createdAt: string;
};

const ReviewList = ({ productId }: Props) => {
   const SummaryMutation = useMutation<SummarizeResponse>({
      mutationFn: () => reviewsApi.summarizeReviews(productId),
   });
   const {
      data: reviewData,
      error,
      isLoading,
   } = useQuery<ReviewsResponse>({
      queryKey: ['reviews', productId],
      queryFn: () => reviewsApi.getReviews(productId),
      retry: 3,
      staleTime: 60 * 60 * 24, // 24h
   });

   if (isLoading)
      return (
         <div className="flex flex-col gap-5 p-4">
            {[1, 2, 3].map((i) => (
               <div key={i}>
                  <Skeleton width="150px" />
                  <Skeleton width="100px" />
                  <Skeleton count={2} />
               </div>
            ))}
         </div>
      );

   if (error) {
      return (
         <p className="text-red-600">Could not fetch reviews, try again!</p>
      );
   }

   if (!reviewData?.reviews.length) return null;

   const currentSummary = SummaryMutation.data?.summary || reviewData.summary;
   return (
      <div className="p-4">
         <div className="mb-5">
            {currentSummary ? (
               currentSummary
            ) : (
               <div>
                  <Button
                     onClick={() => SummaryMutation.mutate()}
                     className="self-start cursor-pointer"
                     disabled={SummaryMutation.isPending}
                  >
                     Summarize
                     <HiOutlineSparkles />
                  </Button>
                  {SummaryMutation.isPending && (
                     <div className="py-3">
                        <Skeleton count={3} />
                     </div>
                  )}
                  {SummaryMutation.isError && (
                     <p className="text-red-500">
                        Could not summarize the revoews, somtheing went Wrong!
                     </p>
                  )}
               </div>
            )}
         </div>
         <div className="flex flex-col gap-5">
            {reviewData?.reviews.map((review) => (
               <div key={review.id}>
                  <div className="font-semibold">{review.author}.</div>
                  <div>
                     <StarRating rate={review.rating} />
                  </div>
                  <p className="py-2">{review.content}</p>
               </div>
            ))}
         </div>
      </div>
   );
};

export default ReviewList;
