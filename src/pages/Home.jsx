import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';

const Home = () => {
    const [playerId, setPlayerId] = useState('');
    const navigate = useNavigate();

    const handleStart = (e) => {
        e.preventDefault();
        if (playerId.trim()) {
            localStorage.setItem('pixel_game_id', playerId);
            navigate('/game');
        }
    };

    return (
        <Layout>
            <div style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                textAlign: 'center'
            }}>
                <h1 style={{
                    color: 'var(--color-primary)',
                    textShadow: '4px 4px 0 #000',
                    marginBottom: '2rem',
                    fontSize: '2rem',
                    lineHeight: '1.5'
                }}>
                    PIXEL<br />GLADIATOR
                </h1>

                <form onSubmit={handleStart} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div className="pixel-border" style={{ padding: '4px', backgroundColor: '#fff' }}>
                        <input
                            type="text"
                            placeholder="ENTER PLAYER ID"
                            value={playerId}
                            onChange={(e) => setPlayerId(e.target.value)}
                            style={{
                                fontFamily: 'var(--font-pixel)',
                                border: 'none',
                                outline: 'none',
                                padding: '10px',
                                fontSize: '1rem',
                                width: '250px',
                                textAlign: 'center',
                                textTransform: 'uppercase'
                            }}
                            autoFocus
                        />
                    </div>

                    <button
                        type="submit"
                        className="pixel-border"
                        style={{
                            fontFamily: 'var(--font-pixel)',
                            backgroundColor: 'var(--color-primary)',
                            color: '#000',
                            border: '4px solid #000',
                            padding: '15px',
                            fontSize: '1.2rem',
                            cursor: 'pointer',
                            marginTop: '1rem',
                            transition: 'transform 0.1s'
                        }}
                        onMouseDown={(e) => e.target.style.transform = 'scale(0.95)'}
                        onMouseUp={(e) => e.target.style.transform = 'scale(1)'}
                    >
                        INSERT COIN
                    </button>
                </form>

                <div style={{ marginTop: '3rem', fontSize: '0.8rem', color: '#666', animation: 'blink 1s infinite' }}>
                    PRESS ENTER TO START
                </div>

                {/* Debug Info */}
                <div style={{
                    marginTop: '2rem',
                    padding: '10px',
                    border: '1px dashed #666',
                    fontSize: '0.6rem',
                    textAlign: 'left',
                    color: '#888',
                    width: '100%',
                    wordBreak: 'break-all'
                }}>
                    <strong>DEBUG INFO:</strong><br />
                    ENV URL LOADED: {import.meta.env.VITE_GOOGLE_APP_SCRIPT_URL ? "YES" : "NO"}<br />
                    URL PREVIEW: {import.meta.env.VITE_GOOGLE_APP_SCRIPT_URL ? import.meta.env.VITE_GOOGLE_APP_SCRIPT_URL.substring(0, 30) + "..." : "N/A"}<br />
                    MODE: {import.meta.env.MODE}
                </div>

                <style>
                    {`
            @keyframes blink {
              0%, 100% { opacity: 1; }
              50% { opacity: 0; }
            }
          `}
                </style>
            </div>
        </Layout>
    );
};

export default Home;
