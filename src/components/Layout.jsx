import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="crt-effect" style={{
            width: '100%',
            maxWidth: '800px',
            height: '600px',
            backgroundColor: '#2b2b2b',
            border: '20px solid #4a4a4a',
            padding: '2rem',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column'
        }}>
            <div style={{
                position: 'absolute',
                top: '-20px',
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: '#000',
                color: '#fff',
                padding: '2px 10px',
                fontSize: '12px',
                border: '2px solid #4a4a4a',
                borderTop: 'none'
            }}>
                PIXEL-STATION
            </div>
            {children}
        </div>
    );
};

export default Layout;
