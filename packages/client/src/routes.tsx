import { createBrowserRouter } from 'react-router-dom';
import Chatbot from './pages/Chatbot';
import Layout from './pages/Layout';
import ReviewList from './components/reviews/ReviewList';

const router = createBrowserRouter([
   {
      path: '/',
      element: <Layout />,
      children: [
         { index: true, element: <Chatbot /> },
         {
            path: 'reviews',
            element: <ReviewList productId="6953f6c42ad685a894c09491" />,
         },
      ],
   },
]);

export default router;
