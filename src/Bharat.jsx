import React, { useState } from 'react';

const names = ["bharat", "savya", "priyam", "khushi", "prem"];

const Bharat = () => {
  const [randomName, setRandomName] = useState("");

  const handleClick = () => {
    const randomIndex = Math.floor(Math.random() * names.length);
    setRandomName(names[randomIndex]);
  };

  return (
    <div>
      <button onClick={handleClick}>Show Random Name</button>
      <div>{randomName}</div>
    </div>
  );
}

export default Bharat;