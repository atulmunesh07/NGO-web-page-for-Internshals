import React from 'react';

const NgoButton = ({ label = "Donate Now", onClick }) => {
  return (
    <button
      onClick={onClick}
      className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-6 rounded-full shadow-md transition duration-300 ease-in-out"
    >
      {label}
    </button>
  );
};

export default NgoButton;
