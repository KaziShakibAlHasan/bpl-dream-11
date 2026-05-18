import React, { use, useState } from "react";
import AvailablePlayers from "./AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./SelectedPlayers";

const Player = ({ PlayerPromise, coin, setCoin }) => {

  const players = use(PlayerPromise);
  const [selectedType, setSelected] = useState('Available')
  const [selectedPlayer, setSelectedPlayer] = useState([]);
  return (
    <div>
      <div>
        <div className=" container mx-auto mt-5 flex justify-between items-center gap-4">
          { selectedType === 'Available' ? <h2 className="font-bold">Available Player</h2> : <h2 className="font-bold">Selected Player ( {selectedPlayer.length}/{players.length})</h2>}
          {/* name of each tab group should be unique */}
          <div className="tabs tabs-box">
            <input
              type="radio"
              onClick={()=> setSelected('Available')}
              name="my_tabs_1"
              className={`tab ${selectedType === 'Available' ? 'bg-[#E7FE29]' : ''}`}
            
              aria-label="Available"
            
            />
            <input
              type="radio"
              name="my_tabs_1"
              onClick={()=> setSelected('Selected')}
              className={`tab rounded-l-none rounded-r-xl ${selectedType === 'Selected' ? 'bg-[#E7FE29]' : ''}`}
              aria-label="Selected"
              defaultChecked
            />
            </div>
            
            
          
        </div>
      </div>
      {selectedType === 'Available' ? <div  className="grid grid-cols-1 md:grid-cols-3 container mx-auto mt-10 ">
        {players.map((player, index) => (
          <AvailablePlayers key={index} player={player} coin={coin} setCoin={setCoin} selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer} />
        ))}
      </div> : < SelectedPlayers  selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer} coin={coin} setCoin={setCoin}/>}
    </div>
  );
};

export default Player;
