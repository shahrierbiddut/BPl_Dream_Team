import { useRef } from "preact/hooks";
import "./app.css";
import Banner from "./component/banner";
import Players from "./component/players";
import Navbar from "./component/Navbar";

const fetchPlayer = async () => {
  const res = await fetch("/data.json"); // ✅ fixed path
  return res.json();
};

function App() {
  const playersPromise = useRef(null);

  if (!playersPromise.current) {
    playersPromise.current = fetchPlayer();
  }

  return (
    <>
      <Navbar />
      <Banner />
      <Players playersPromise={playersPromise.current} />
    </>
  );
}

export default App;