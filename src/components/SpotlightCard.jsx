import { useState } from "react";

const SpotlightCard = ({ children, className }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // Cursor ki position ko card ke relative set kar rahe hain
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      className={`spotlight-card ${className}`}
      onMouseMove={handleMouseMove}
      style={{
        background: `radial-gradient(300px circle at ${position.x}px ${position.y}px, rgba(0, 201, 141, 0.15), transparent 80%)`
      }}
    >
      {children}
    </div>
  );
};

export default SpotlightCard;
