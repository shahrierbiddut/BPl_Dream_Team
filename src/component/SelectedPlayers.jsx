import React from "react";
import { FaTrash } from "react-icons/fa";

const SelectedPlayers = ({ selectedPlayers, removePlayer, toggleView }) => {
  return (
    <div className="container mx-auto my-[60px] px-4">

      {/* Player List */}
      <div className="space-y-4 mb-8">
        {selectedPlayers.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No players selected yet. Add some players!</p>
        ) : (
          selectedPlayers.map((player, index) => (
            <div
              key={index}
              className="flex items-center justify-between bg-white shadow-md rounded-lg p-4 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              {/* Left - Player Info */}
              <div className="flex items-center gap-4 flex-1">
                {/* Player Image Placeholder */}
                <div className="w-16 h-16 bg-gray-300 rounded-md shrink-0 overflow-hidden">
                  {player.PlayerImg ? (
                    <img 
                      src={player.PlayerImg} 
                      alt={player.PlayerName}
                      className="w-full h-full object-cover"
                    />
                  ) : null}
                </div>

                {/* Player Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-800">{player.PlayerName}</h3>
                  <p className="text-sm text-gray-500">{player.BattingStyle}</p>
                </div>
              </div>

              {/* Right - Delete Button */}
              <button
                onClick={() => removePlayer(player)}
                className="text-red-500 hover:text-red-700 transition-colors p-2 hover:bg-red-50 rounded-md"
                title="Remove player"
              >
                <FaTrash size={20} />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add More Player Button */}
      {selectedPlayers.length > 0 && (
        <div className="mb-8">
          <button 
            onClick={() => toggleView(false)}
            className="btn bg-[#E7FE29] text-black font-semibold border-none hover:bg-[#E7FE29] px-6 py-2 rounded-lg"
          >
            Add More Player
          </button>
        </div>
      )}
    </div>
  );
};

export default SelectedPlayers;