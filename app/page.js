
'use client';
// pages/index.js
import { useState } from 'react';
import LikeButton from './like-button';
// Header component
function Header({ title = 'Default title' }) {
  return <h1>{title}</h1>;
}

// HomePage component
export default function HomePage() {
  const names = ['Ada Lovelace', 'Grace Hopper', 'Margaret Hamilton'];
  const [likes, setLikes] = useState(0); // initialize state

  function handleClick() {
    setLikes(likes + 1);
  }

  return (
    <div>
      <Header title="Develop. Preview. Ship." />
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <LikeButton/>
    </div>
  );
}
