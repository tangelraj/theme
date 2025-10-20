// src/components/Card.jsx
import React from "react";

const Card = ({ theme }) => {
  const cardClasses =
    theme === "light"
      ? "bg-white text-gray-800 border-gray-300"
      : "bg-gray-800 text-gray-100 border-gray-700";

  return (
    <div
      className={`max-w-sm mx-auto border rounded-xl p-6 shadow-md transition-colors duration-500 ${cardClasses}`}
    >
      <h2 className="text-xl font-semibold mb-2">Themed Card</h2>
      <p className="text-gray-500">
        This card automatically adapts to {theme} mode.
      </p>
    </div>
  );
};

export default Card;
