import Player from "./Player";
import { MdDelete } from "react-icons/md";

const SelectedPlayers = ({ selectedPlayer, setSelectedPlayer, coin , setCoin }) => {
  const handleDeleteSelectedPlayer = (player) => {
    const filterPlayer = selectedPlayer.filter(selectedPlayer => selectedPlayer.playerName != player.playerName);
    setSelectedPlayer(filterPlayer)
    setCoin(coin + player.price)
  }
  return (
    <div className="container mx-auto mb-20 mt-10">
      <div className="space-y-5">
        { selectedPlayer.length === 0 ?
          <div className="flex gap-2 flex-col items-center h-100 font-semibold text-xl justify-center">
            <h2>No player Selected yet</h2>
            <p>Go to Available tab to select players</p>
          </div>
        :
         selectedPlayer.map((Player, index) => {
          return (
            <div key={index} className="flex items-center gap-6 justify-between p-5 rounded-2xl border">
              <div className="flex items-center gap-5">
                <img
                  className="h-20 w-auto rounded-xl"
                  src={Player.image}
                  alt={Player.playerName}
                />
                <div>
                  <h2 className="flex items-center gap-2 font-bold text-3xl">
                    {Player.playerName}
                  </h2>
                  <p>{Player.playerType}</p>
                </div>
              </div>
              <button
              onClick={()=> handleDeleteSelectedPlayer(Player)}
              className="btn text-red-500">

                <MdDelete />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default SelectedPlayers;
