import React, { useEffect, useState } from 'react';

const ShootingStars = () => {
  const [stars, setStars] = useState([]);

  useEffect(() => {
    const createStar = () => {
      const star = {
        id: Math.random(),
        top: Math.random() * 50 + '%',
        left: Math.random() * 100 + '%',
        animationDuration: Math.random() * 1 + 0.5 + 's',
        size: Math.random() * 2 + 1
      };
      
      setStars(prev => [...prev, star]);
      
      setTimeout(() => {
        setStars(prev => prev.filter(s => s.id !== star.id));
      }, 2000);
    };

    const interval = setInterval(() => {
      if (Math.random() > 0.3) {
        createStar();
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map(star => (
        <div
          key={star.id}
          className="absolute shooting-star"
          style={{
            top: star.top,
            left: star.left,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: star.animationDuration
          }}
        >
          <div className="shooting-star-tail"></div>
        </div>
      ))}
    </div>
  );
};

export default ShootingStars;
