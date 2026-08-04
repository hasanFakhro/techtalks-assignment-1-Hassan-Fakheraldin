'use client'
import React from 'react';

const JoinButton = () => {
  const [joined, setJoined] = React.useState(false);

  console.log('Current state:', joined);  // Debug

  return (
    <button 
      type="button"
      onClick={() => {
        console.log('Clicked!');
        setJoined(!joined);
      }}
     className="px-6 py-2 bg-orange-500 text-white rounded-lg"
    >
      {joined ? 'Leave Community' : 'Join Community'}
    </button>
  );
};

export default JoinButton;


