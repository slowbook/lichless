    import React from 'react';
import axios from 'axios';
import { useState } from 'react';

    const Tournaments = () => {
      const [username, setUsername] = React.useState('');
    const [data, setData] = React.useState(null);
    
    async function getdata(e) {
      const input = await axios.get(`https://lichess.org/api/tournament`);
      console.log("hi");
      setData(input.data);
    }
  return (
    <>
    <button onClick={getdata}>Get Tournaments</button>
    <div>Upcoming Tournaments:</div>
    <ul>
      {data?.map((tournament) => (
        <li key={tournament.id}>{tournament.name}</li>
      ))}
    </ul>
    </>
  );
};

        export default Tournaments;