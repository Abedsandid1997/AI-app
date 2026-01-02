import { FaRegStar } from 'react-icons/fa';
import { FaStar } from 'react-icons/fa';
const StarRating = ({ rate }: { rate: number }) => {
   const maxRate = [1, 2, 3, 4, 5];
   return (
      <div className="flex gap-1">
         {maxRate.map((m) =>
            m <= rate ? (
               <FaStar key={m} color="gold" />
            ) : (
               <FaRegStar key={m} color="gold" />
            )
         )}
      </div>
   );
};

export default StarRating;
