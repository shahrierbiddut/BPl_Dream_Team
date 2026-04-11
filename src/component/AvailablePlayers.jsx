import React from "react";
import Card from "./Card";

const AvailablePlayers = ({ players, handleSelectPlayer, selectedPlayers = [] }) => {
  return (
    <div className="container mx-auto p-8">
      {/* <h1 className="text-4xl font-bold mb-10">Available Players</h1> */}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {players.map((player, index) => (
          <Card 
            key={index} 
            player={player} 
            handleSelectPlayer={handleSelectPlayer}
            selectedPlayers={selectedPlayers}
          />
        ))}
      </div>
    </div>
  );
};

export default AvailablePlayers;