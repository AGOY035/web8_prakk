import React from "react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-xs font-bold">R</span>
            </div>
            <span className="text-sm font-semibold text-gray-800">ruang ekspresi</span>
          </div>

          <ul className="flex space-x-6">
            {['Home','About','Program','Project','Testimonials','Contact'].map((item)=>(
              <li key={item}>
                <a className="text-gray-600 hover:text-blue-600 text-sm font-medium">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
