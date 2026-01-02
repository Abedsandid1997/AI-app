import Navbar from '@/components/Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
   return (
      <div className="flex flex-col p-4 h-screen w-screen">
         <Navbar />
         <Outlet />
      </div>
   );
};

export default Layout;
