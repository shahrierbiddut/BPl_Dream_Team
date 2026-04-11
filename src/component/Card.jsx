import React from "react";
import { FaUser, FaFlag } from "react-icons/fa";

const Card = ({ player, handleSelectPlayer, selectedPlayers = [] }) => {
  // Check if player is already selected
  const isSelected = selectedPlayers.some(p => p.PlayerName === player.PlayerName);

  return (
    <div className="card bg-white shadow-lg rounded-2xl overflow-hidden transition-all duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1">
      
      {/* Player Image */}
      <figure className="h-48 bg-gray-200">
        <img
          src={
            player.PlayerImg ||
            "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
          }
          alt={player.PlayerName}
          className="w-full h-full object-cover object-top"
        />
      </figure>

      <div className="card-body p-6">
        
        {/* Player Name */}
        <div className="flex items-center gap-3 mb-2">
          <FaUser className="text-gray-500 text-lg" />
          <h2 className="card-title text-2xl">{player.PlayerName}</h2>
        </div>

        {/* Country */}
        <div className="flex items-center gap-2 text-gray-600 mb-4">
          <FaFlag className="text-gray-400" />
          <span>{player.PlayerCountry}</span>
          <span className="ml-auto bg-gray-200 px-3 py-1 rounded-full text-sm font-semibold">
            {player.PlayerType}
          </span>
        </div>

        {/* Stats */}
        <div className="space-y-3 border-t border-gray-200 pt-4">
          
          <div className="flex justify-between">
            <span className="text-gray-600 font-semibold">Rating</span>
            <span className="font-bold text-lg">⭐ {player.Rating}</span>
          </div>

          {/* ⚠️ Fixed এখানে */}
          <div className="flex justify-between">
            <span className="text-gray-600 font-semibold">Batting</span>
            <span className="text-gray-700">{player.BattingStyle}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-600 font-semibold">Price</span>
            <span className="text-gray-700 font-bold">
              ${player.Price.toLocaleString()}
            </span>
          </div>
        </div>

        {/* ✅ Button (MAIN FIX) */}
        <div className="card-actions mt-6">
          <button
            onClick={() => handleSelectPlayer(player)}
            disabled={isSelected}
            className={`btn w-full rounded-lg font-semibold transition-colors ${
              isSelected 
                ? 'bg-green-500 text-white hover:bg-green-600 border-none' 
                : 'btn-primary'
            }`}
          >
            {isSelected ? 'Selected ✓' : 'Choose Player'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Card;