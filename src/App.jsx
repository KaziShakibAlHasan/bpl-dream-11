
import { Suspense, useState } from "react";
import "./App.css";
import Banner from "./components/NavBar/Banner/Banner";
import NavBar from "./components/NavBar/NavBar";
import Player from "./components/Player/Player";
import Footer from "./components/Footer/Footer";


const fetchPlayer = async () => {
  const res = await fetch("/data.json");
  return res.json();
}

function App() {
  const PlayerPromise = fetchPlayer();
  const [coin, setCoin] = useState(50000)
  return (
    <>
     <NavBar coin={coin}/>
     <Banner/>
     <Suspense fallback={<span className="loading loading-bars loading-xl"></span>}>
      <Player  PlayerPromise={PlayerPromise} coin={coin} setCoin={setCoin}  />
     </Suspense>
      <Footer/>
      
    </>
  );
}

export default App;
