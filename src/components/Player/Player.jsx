import React, { use, useState } from "react";
import AvailablePlayers from "./AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./SelectedPlayers";

const Player = ({ PlayerPromise, coin, setCoin }) => {
  console.log(PlayerPromise);
  const players = use(PlayerPromise);
  const [selectedType, setSelected] = useState('Available')
  return (
    <div>
      <div>
        <div className=" container mx-auto mt-5 flex justify-between items-center gap-4">
          { selectedType === 'Available' ? <h2 className="font-bold">Available Player</h2> : <h2 className="font-bold">Selected Player</h2>}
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
        {players.map((player) => (
          <AvailablePlayers player={player} coin={coin} setCoin={setCoin} />
        ))}
      </div> : <SelectedPlayers/>}
    </div>
  );
};

export default Player;
