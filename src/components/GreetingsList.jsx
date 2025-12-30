import React from 'react';
import GreetingCard from './GreetingCard';

const GreetingsList = ({ greetings }) => {
  return (
    <div style={{ marginTop: '20px' }}>
      <h3>רשימת ברכות:</h3>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
        {greetings.map((text, index) => (
          <GreetingCard key={index} greeting={text} />
        ))}
      </div>
    </div>
  );
};

export default GreetingsList;