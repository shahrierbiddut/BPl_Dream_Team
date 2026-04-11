import { useEffect, useState } from "preact/hooks";
import AvailablePlayers from "./AvailablePlayers";

const Players = ({ playersPromise, handleSelectPlayer, isSelectedView, toggleView, selectedPlayersCount, selectedPlayers = [] }) => {  
  const [players, setPlayers] = useState([]);
  useEffect(() => {
    playersPromise
      .then(data => {
        setPlayers(data);
      })
      .catch(err => {
        console.error("Error loading players:", err);
      });
  }, [playersPromise]); 

  return (
    <div className="container mx-auto my-[60px]">
        <div className="flex justify-between gap-4 items-center mb-8">
            <h1 className="text-3xl font-bold margin-left">
              {isSelectedView ? `Selected Player (${selectedPlayersCount}/6)` : 'Available Players'}
            </h1>
            <div className="flex gap-2">
                <button 
                  onClick={() => toggleView(false)}
                  className={`btn border-none font-semibold px-6 py-2 ${
                    !isSelectedView 
                      ? 'bg-[#e4a51c] text-black hover:bg-[#bee727]' 
                      : 'bg-gray-300 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                    Available
                </button>
                <button 
                  onClick={() => toggleView(true)}
                  className={`btn border-none font-semibold px-6 py-2 ${
                    isSelectedView 
                      ? 'bg-[#E7FE29] text-black hover:bg-[#E7FE29]' 
                      : 'bg-gray-300 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                    Selected ({selectedPlayersCount})
                </button>
            </div>
        </div>
      
      {!isSelectedView && <AvailablePlayers players={players} handleSelectPlayer={handleSelectPlayer} selectedPlayers={selectedPlayers} />}
    </div>
  );
};

export default Players;