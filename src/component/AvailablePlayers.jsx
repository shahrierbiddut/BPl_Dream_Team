import React from "react";
import { FaUser, FaMapMarkerAlt, FaFlag } from "react-icons/fa";

const AvailablePlayers = ({ players }) => {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold mb-10">Available Players</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {players.map((player, index) => (
          <div key={index} className="card bg-white shadow-lg rounded-2xl overflow-hidden hover:shadow-2xl transition">
            {/* Player Image */}
            <figure className="h-48 bg-gray-200">
              <img 
                src={player.PlayerImg || "https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"} 
                alt={player.PlayerName} 
                className="w-full h-full object-cover object-top" 
              />
            </figure>

            <div className="card-body p-6">
              {/* Player Name with Icon */}
              <div className="flex items-center gap-3 mb-2">
                <FaUser className="text-gray-500 text-lg" />
                <h2 className="card-title text-2xl">{player.PlayerName}</h2>
              </div>

              {/* Country with Icon */}
              <div className="flex items-center gap-2 text-gray-600 mb-4">
                <FaFlag className="text-gray-400" />
                <span>{player.PlayerCountry}</span>
                <span className="ml-auto bg-gray-200 px-3 py-1 rounded-full text-sm font-semibold">
                  {player.PlayerType}
                </span>
              </div>

              {/* Stats Grid */}
              <div className="space-y-3 border-t border-gray-200 pt-4">
                <div className="flex justify-between">
                  <span className="text-gray-600 font-semibold">Rating</span>
                  <span className="font-bold text-lg">⭐ {player.Rating}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 font-semibold">{player.BattingStyle}</span>
                  <span className="text-gray-700">{player.BattingStyle}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600 font-semibold">Price</span>
                  <span className="text-gray-700 font-bold">${player.Price.toLocaleString()}</span>
                </div>
              </div>

              {/* Choose Player Button */}
              <div className="card-actions mt-6">
                <button className="btn btn-primary w-full rounded-lg font-semibold">
                  Choose Player
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AvailablePlayers;
