import React from 'react';

const Leaderboards = () => {
    const [info, setInfo] = React.useState(null);
    
    async function getInfo() {
        try {
            const response = await fetch('https://lichess.org/api/player');
            const data = await response.json();
            setInfo(data);
        } catch (error) {
            console.error('Error fetching leaderboards:', error);
        }
    }
    
    return (
        <div>
            <button onClick={getInfo}>Get leaderboards</button>
            
            {info && (
                <ul>
                    {Object.entries(info).map(([category, players]) => (
                        <li key={category}>
                            <h2>{category.charAt(0).toUpperCase() + category.slice(1)} Leaderboard</h2>
                            <ol>
                                {players.map((player, index) => (
                                    <li key={player.id}>
                                        <strong>{player.username}</strong> - 
                                        Rating: {player.perfs[category].rating}, 
                                        Progress: <span style={{color: player.perfs[category].progress >= 0 ? 'green' : 'red'}}>
                                            {player.perfs[category].progress > 0 ? '+' : ''}{player.perfs[category].progress}
                                        </span>
                                        {player.title && `, Title: ${player.title}`}
                                        {player.online}
                                        {player.patron}
                                    </li>
                                ))}
                            </ol>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default Leaderboards;