import { useRef, useState } from "preact/hooks";
import "./app.css";
import Banner from "./component/banner";
import Players from "./component/players";
import Navbar from "./component/Navbar";
import SelectedPlayers from "./component/SelectedPlayers";
import AvailablePlayers from "./component/AvailablePlayers";
import Newsletter from "./component/Newsletter";
import Footer from "./component/Footer";

const fetchPlayer = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  const playersPromise = useRef(null);

  // ✅ Selected Players State
  const [selectedPlayers, setSelectedPlayers] = useState([]);
  const [isSelectedView, setIsSelectedView] = useState(false);
  const [availablePlayers, setAvailablePlayers] = useState([]);

  if (!playersPromise.current) {
    playersPromise.current = fetchPlayer();
    playersPromise.current.then(setAvailablePlayers).catch(err => {
      console.error("Error loading players:", err);
    });
  }

  // ✅ Add Player
  const handleSelectPlayer = (player) => {
    if (selectedPlayers.length >= 6) {
      alert("You can only select 6 players!");
      return;
    }

    const exists = selectedPlayers.find(
      (p) => p.PlayerName === player.PlayerName
    );

    if (exists) {
      alert("Player already selected!");
      return;
    }

    setSelectedPlayers([...selectedPlayers, player]);
  };

  // ✅ Remove Player
  const removePlayer = (player) => {
    const updated = selectedPlayers.filter(
      (p) => p.PlayerName !== player.PlayerName
    );
    setSelectedPlayers(updated);
  };

  // ✅ Toggle View
  const toggleView = (view) => {
    setIsSelectedView(view);
  };

  return (
    <>
      <Navbar />
      <div className="pt-20">
        <Banner />

        {/* ✅ Players Section - Available or Selected */}
        <Players
          playersPromise={playersPromise.current}
          handleSelectPlayer={handleSelectPlayer}
          isSelectedView={isSelectedView}
          toggleView={toggleView}
          selectedPlayersCount={selectedPlayers.length}
          selectedPlayers={selectedPlayers}
        />

        {/* ✅ Selected Players Section */}
        {isSelectedView && (
          <SelectedPlayers
            selectedPlayers={selectedPlayers}
            removePlayer={removePlayer}
            toggleView={toggleView}
          />
        )}

        {/* ✅ Newsletter Section */}
        <Newsletter />

        {/* ✅ Footer Section */}
        <Footer />
      </div>
    </>
  );
}

export default App;