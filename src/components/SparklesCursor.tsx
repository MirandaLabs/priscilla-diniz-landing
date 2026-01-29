import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMousePosition } from '../hooks/useMousePosition';
interface Sparkle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
}
export function SparklesCursor() {
  const { x, y } = useMousePosition();
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);
  // Add new sparkles as mouse moves
  useEffect(() => {
    if (x === 0 && y === 0) return; // Don't spawn at 0,0 initially
    const colors = ['#F5C6D0', '#D4AF37', '#B76E79', '#FFF'];
    const newSparkle: Sparkle = {
      id: Date.now(),
      x,
      y,
      size: Math.random() * 10 + 5,
      color: colors[Math.floor(Math.random() * colors.length)]
    };
    setSparkles((prev) => [...prev.slice(-15), newSparkle]); // Keep last 15 sparkles
    const timeout = setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
    }, 800);
    return () => clearTimeout(timeout);
  }, [x, y]);
  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <AnimatePresence>
        {sparkles.map((sparkle) =>
        <motion.div
          key={sparkle.id}
          initial={{
            opacity: 1,
            scale: 0,
            x: sparkle.x,
            y: sparkle.y
          }}
          animate={{
            opacity: 0,
            scale: 1,
            x: sparkle.x + (Math.random() * 20 - 10),
            y: sparkle.y + (Math.random() * 20 + 10)
          }}
          exit={{
            opacity: 0
          }}
          transition={{
            duration: 0.8,
            ease: 'easeOut'
          }}
          style={{
            position: 'absolute',
            width: sparkle.size,
            height: sparkle.size,
            borderRadius: '50%',
            backgroundColor: sparkle.color,
            boxShadow: `0 0 ${sparkle.size / 2}px ${sparkle.color}`
          }} />

        )}
      </AnimatePresence>
    </div>);

}