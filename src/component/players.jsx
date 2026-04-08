import { useEffect, useState } from "preact/hooks";
import AvailablePlayers from "./AvailablePlayers";

const Players = ({ playersPromise }) => {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    playersPromise
      .then(data => {
        setPlayers(data);
      })
      .catch(err => {
        console.error("Error loading players:", err);
      });
  }, [playersPromise]); // ✅ fixed dependency

  if (players.length === 0) {
    return <p>Loading players...</p>; // ✅ added loading
  }

  return (
    <div>
      <AvailablePlayers players={players} />
    </div>
  );
};

export default Players;