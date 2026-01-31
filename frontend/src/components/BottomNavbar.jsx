import React from "react";

const BottomNavbar = () => {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white shadow-t p-2 flex justify-around lg:hidden">
      <a href="#" className="flex flex-col items-center text-sm">
        🏠
        <span>Home</span>
      </a>
      <a href="#" className="flex flex-col items-center text-sm">
        ✉️
        <span>Invitations</span>
      </a>
      <a href="#" className="flex flex-col items-center text-sm">
        💰
        <span>Transactions</span>
      </a>
      <a href="#" className="flex flex-col items-center text-sm">
        📞
        <span>Support</span>
      </a>
    </nav>
  );
};

export default BottomNavbar;
