import React, { useState } from "react";
import { FaFlagUsa, FaUser } from "react-icons/fa";
import { toast } from "react-toastify";

const AvailablePlayers = ({ player, coin, setCoin, selectedPlayer, setSelectedPlayer }) => {
  const [ isSelected, setSelected] = useState(false);
  const handleBtn = () => {
    
     let newCoin = coin -player.price;
     if(newCoin >= 0){
      setCoin(coin - player.price);
     }
     else{
     
      toast('not enough to purchase this player')
      return;
     }
     toast.success(`${player.playerName} is Selected`)
     setSelected(true)
     setSelectedPlayer([...selectedPlayer, player])
  }
  return (
    <div>
   
      <div className="card bg-base-100  shadow-sm">
        <figure>
          <img className="w-96 h-60" src={player.image} alt="player" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            <FaUser />
            {player.playerName}
          </h2>
          <div className="flex justify-between items-center">
            <div className=" flex gap-2 items-center">
              <FaFlagUsa />
              <p>{player.playerCountry}</p>
            </div>
            <button className="btn ">{player.playerType}</button>
          </div>
          <div className="divider"></div>
          <h2 className="font-bold">Rating ({player.rating})</h2>
          <div className=" flex font-bold justify-between">
            <p>{player.battingStyle}</p>
            <p>{player.bowlingStyle}</p>
          </div>
          <p>
            A card component has a figure, a body part, and inside body there
            are title and actions parts
          </p>
          <div className="card-actions items-center justify-between">
            <p className="font-bold">Price: ${player.price}</p>
            <button disabled={isSelected} onClick={()=>handleBtn()} className="btn ">{ isSelected === true ? 'Selected' : 'Choose Player' }</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AvailablePlayers;
