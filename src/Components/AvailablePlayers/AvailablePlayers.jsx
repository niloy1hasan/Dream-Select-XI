import React, { use } from 'react';
import Player from '../Player/Player';

const AvailablePlayers = ({playersPromise}) => {
    const players = use(playersPromise);
    console.log(players);
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-5 gap-x-3 max-w-[1320px] w-11/12 mx-auto mt-3">
            {players.map(player => <Player playerInfo={player} key={player.id}></Player>)}
        </div>
    );
};

export default AvailablePlayers;