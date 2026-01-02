import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
   const [open, setOpen] = useState(false);

   return (
      <nav className="w-full bg-white border-b shadow-sm">
         <div className="max-w-7xl mx-auto px-4">
            <div className="flex h-16 items-center justify-between">
               {/* Logo */}
               <div className="text-xl font-bold text-gray-900">MyAI-App</div>

               {/* Desktop menu */}
               <div className="hidden md:flex space-x-8">
                  <Link to="/" className="text-gray-600 hover:text-gray-900">
                     Chat
                  </Link>
                  <Link
                     to="/reviews"
                     className="text-gray-600 hover:text-gray-900"
                  >
                     Reviews
                  </Link>
               </div>

               {/* CTA */}

               {/* Mobile button */}
               <button
                  className="md:hidden text-gray-700"
                  onClick={() => setOpen(!open)}
               >
                  ☰
               </button>
            </div>
         </div>

         {/* Mobile menu */}
         {open && (
            <div className="md:hidden border-t bg-white">
               <div className="flex flex-col space-y-2 px-4 py-4">
                  <Link to="/" className="text-gray-600 hover:text-gray-900">
                     Chat
                  </Link>
                  <Link
                     to="/reviews"
                     className="text-gray-600 hover:text-gray-900"
                  >
                     Reviews
                  </Link>
               </div>
            </div>
         )}
      </nav>
   );
}
