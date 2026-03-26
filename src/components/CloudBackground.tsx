import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface Cloud {
  id: number;
  x: number;
  y: number;
  scale: number;
  speed: number;
  driftSpeed: number;
  opacity: number;
}

export const CloudBackground: React.FC = () => {
  const [clouds, setClouds] = useState<Cloud[]>([]);
  const { scrollY } = useScroll();
  
  useEffect(() => {
    // Generate more clouds and spread them further
    const newClouds: Cloud[] = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 8000, // Increased range for full page
      scale: 0.8 + Math.random() * 2,
      speed: 0.05 + Math.random() * 0.3,
      driftSpeed: 10 + Math.random() * 20, // Slower, more natural drift
      opacity: 0.3 + Math.random() * 0.5,
    }));
    setClouds(newClouds);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {clouds.map((cloud) => (
        <CloudItem key={cloud.id} cloud={cloud} scrollY={scrollY} />
      ))}
    </div>
  );
};

const CloudItem: React.FC<{ cloud: Cloud; scrollY: any }> = ({ cloud, scrollY }) => {
  // Parallax effect: move clouds downward as user scrolls down
  const yOffset = useTransform(scrollY, [0, 10000], [0, 10000 * cloud.speed]);
  
  return (
    <motion.div
      style={{
        left: `${cloud.x}%`,
        top: cloud.y,
        y: yOffset,
        scale: cloud.scale,
        opacity: cloud.opacity,
      }}
      className="absolute pointer-events-auto"
      whileHover={{ 
        scale: cloud.scale * 1.1,
        transition: { type: "spring", stiffness: 300, damping: 10 }
      }}
    >
      <div 
        className="cloud-shape w-24 h-8 animate-drift"
        style={{ animationDuration: `${cloud.driftSpeed}s` }}
      />
    </motion.div>
  );
};
