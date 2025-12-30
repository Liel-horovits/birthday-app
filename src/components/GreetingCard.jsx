import React from 'react';

const GreetingCard = ({ greeting }) => {
  return (
    <div style={{
      border: '1px solid #ccc',
      backgroundColor: 'pink',
      padding: '10px',
      margin: '5px',
      borderRadius: '5px',
      boxShadow: '2px 2px 5px rgba(0,0,0,0.1)'
    }}>
      <p style={{ margin: 0, fontSize: '1.1rem' }}>{greeting}</p>
    </div>
  );
};

export default GreetingCard;