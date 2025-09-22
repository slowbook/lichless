import React from 'react';
import axios from 'axios';
import { useState } from 'react';

const Profile = () => {
    const [username, setUsername] = React.useState('');
    const [data, setData] = React.useState(null);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState(null);
    
    async function getdata(e) {
        if (!username.trim()) {
            setError('Please enter a username');
            return;
        }
        
        setLoading(true);
        setError(null);
        
        try {
            const input = await axios.get(`https://lichess.org/api/user/${username.trim()}`);
            setData(input.data);
        } catch (error) {
            console.error('Error fetching user data:', error);
            setError('User not found or API error');
            setData(null);
        } finally {
            setLoading(false);
        }
    }
    
    return (
        <div>
            <input 
                type="text" 
                onChange={(e) => setUsername(e.target.value)} 
                placeholder="Enter Lichess username" 
                value={username}
            />
            <button onClick={getdata} disabled={loading}>
                {loading ? 'Loading...' : 'Get Data'}
            </button>
            
            {error && <div style={{color: 'red'}}>{error}</div>}
            
            {data && (
                <div>
                    <div>Username: {data.username}</div>
                    <div>Bio: {data.profile?.bio || 'No bio available'}</div>
                    <div>Total Games: {data.count?.all}</div>
                    <div>Ratings
                        <ul>
                            <li>Bullet: {data.perfs?.bullet?.rating || 'N/A'}</li>
                            <li>Blitz: {data.perfs?.blitz?.rating || 'N/A'}</li>
                            <li>Rapid: {data.perfs?.rapid?.rating || 'N/A'}</li>
                            <li>Classical: {data.perfs?.classical?.rating || 'N/A'}</li>
                        </ul>
                    </div>
                    {data.profile?.avatar && (
                        <div><img src={data.profile.avatar} alt="avatar" style={{maxWidth: '100px'}} /></div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Profile;