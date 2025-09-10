import React from "react";

function TopBar() {
  return (
    <div className="bg-[#f0f0b0] text-black py-2 px-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
        <span>alphamarket</span>
        <button className="bg-[#4A7C2F] hover:bg-green-700 px-4 py-1 rounded text-xs font-medium transition-colors">
          Buy now
        </button>
      </div>
    </div>
  );
}

export default TopBar;
