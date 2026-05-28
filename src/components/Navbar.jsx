import React from 'react';

function Navbar() {
  return (
    <nav className="bg-slate-800 text-white p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-400">DevBlog</h1>
        <ul className="flex space-x-4">
          <li className="hover:text-blue-400 cursor-pointer">Home</li>
          <li className="hover:text-blue-400 cursor-pointer">Articles</li>
          <li className="hover:text-blue-400 cursor-pointer">About</li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;