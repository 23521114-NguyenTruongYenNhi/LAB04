import React, { useEffect, useState } from 'react';

export const MouseTracker = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setCoords({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMove); // Start synchronizing

    // Section 1.3: Cleanup function to prevent memory leaks [cite: 24, 263, 264, 277]
    return () => {
      window.removeEventListener('mousemove', handleMove); // Stop synchronizing
    };
  }, []);

  return (
    <div className="mouse-badge">
      Mouse Position: <span>X: {coords.x}, Y: {coords.y}</span>
    </div>
  );
};