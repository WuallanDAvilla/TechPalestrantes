import React, { useState } from "react";

const SpeakerCard = ({ name, title, imageUrl, biography }) => {
  const [isDetailsVisible, setIsDetailsVisible] = useState(false);

  const toggleDetails = () => {
    setIsDetailsVisible(!isDetailsVisible);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105">
      <img
        src={imageUrl}
        alt={`Foto do palestrante ${name}`}
        className="w-full h-64 object-cover object-center"
      />
      <div className="p-6 text-center">
        {" "}
        <h3 className="text-2xl font-bold text-purple-700 mb-2">{name}</h3>
        <p className="text-gray-600 text-md mb-4">{title}</p>
        <button
          onClick={toggleDetails}
          className="px-6 py-2 bg-purple-600 text-white font-semibold rounded-full hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-50 transition-colors duration-200"
        >
          {isDetailsVisible ? "Esconder Detalhes" : "Ver Detalhes"}
        </button>
        {isDetailsVisible && (
          <p className="mt-5 text-gray-700 text-justify text-sm leading-relaxed border-t pt-4 border-gray-200">
            {biography}
          </p>
        )}
      </div>
    </div>
  );
};

export default SpeakerCard;
