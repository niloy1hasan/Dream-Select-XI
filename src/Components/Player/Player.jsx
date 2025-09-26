import React from "react";
import user from '../../assets/player-icon.png'
import flag from '../../assets/flag.png'

const Player = ({playerInfo}) => {
  return (
    <div>
      <div className="card bg-base-100 w-full shadow-sm">
        <figure>
          <img
            src={playerInfo.image_url}
            alt=""
            className="w-full m-6 rounded-2xl"
          />
        </figure>
        <div className="card-body">
            <div className="flex gap-2 items-center">
                <img src={user} alt="" className="h-[20px] w-[20px]"/>
                <h2 className="card-title">{playerInfo.player_name}</h2>
            </div>
            <div className="flex w-full items-center justify-between">
                <div className="flex gap-2 items-center">
                    <img src={flag} alt="" className="h-[14px] w-[14px]"/>
                    <p className="">{playerInfo.country}</p>
                </div>
                <div className="bg-[#131313]/5 py-1.5 px-4 rounded-md text-[#131313]">
                    <p>{playerInfo.playing_role}</p>
                </div>
                
            </div>
            <div className="border border-[#131313]/5 w-full"></div>
            <div className="flex flex-col gap-2">
                <div className="flex w-full items-center justify-between">
                    <h2 className="flex-1">Rating</h2>
                    <p className="flex-1 text-end">{playerInfo.rating}</p>
                </div>
                <div className="flex w-full items-center justify-between">
                    <h2 className="flex-1">{playerInfo.batting_style}</h2>
                    <h2 className="flex-1  text-end">{playerInfo.bowling_style}</h2>
                </div>
                <div className="flex w-full items-center justify-between">
                    <h2 className="flex-1">{playerInfo.price_bdt}</h2>
                    <div className="card-actions justify-end">
                        <button className="btn btn-outline text-[#131313] !border-[#131313]/10">Choose Player</button>
                    </div>
                </div>
            </div>
          
        </div>
      </div>
    </div>
  );
};

export default Player;
