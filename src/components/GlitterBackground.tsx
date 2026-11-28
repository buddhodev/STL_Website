import React, { useEffect, useState } from "react";

export default function GlitterBackground() {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; delay: number; duration: number; color: string }[]>([]);

  useEffect(() => {
    // Generate static-positioned, dynamic-shimmering stable coordinates for 34 particles representing professional fine glitter
    const items = Array.from({ length: 34 }).map((_, i) => {
      const pRandom = Math.sin(i * 92837.283) * 0.5 + 0.5; // deterministic pseudo-random to prevent hydration issues
      
      // Soft academic logo shades suited for a beautiful white theme
      let color = "rgba(12, 35, 64, 0.22)"; // Soft Navy-slate-blue
      if (pRandom > 0.7) {
        color = "rgba(241, 122, 31, 0.22)"; // Soft Orange
      } else if (pRandom > 0.4) {
        color = "rgba(43, 147, 34, 0.22)"; // Soft Green
      }
      
      return {
        id: i,
        x: pRandom * 100, // percentage left
        y: (Math.sin(i * 12345.67) * 0.5 + 0.5) * 100, // percentage top
        size: (Math.sin(i * 543.21) * 0.5 + 0.5) * 2.8 + 1.2, // 1.2px to 4px for tiny, highly professional micro-particles
        delay: (Math.sin(i * 987.65) * 0.5 + 0.5) * 8, // animation delay in seconds
        duration: (Math.sin(i * 135.79) * 0.5 + 0.5) * 14 + 12, // 12s to 26s for ultra-slow luxury tempo
        color
      };
    });
    setParticles(items);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden select-none" style={{ zIndex: -10 }}>
      {/* Background light gradient of complete white and soft gray-blue */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-[#f4f7fa]"></div>
      
      {/* Animated abstract subtle organic gradient blobs to blend the green and gold elegantly */}
      <div className="absolute top-[8%] left-[15%] w-[60vw] h-[60vh] rounded-full bg-[#0c2340]/2 blur-[140px] animate-pulse" style={{ animationDuration: "16s" }}></div>
      <div className="absolute bottom-[15%] right-[10%] w-[55vw] h-[55vh] rounded-full bg-[#f17a1f]/2 blur-[150px] animate-pulse" style={{ animationDuration: "20s" }}></div>
      <div className="absolute top-[35%] right-[25%] w-[50vw] h-[50vh] rounded-full bg-[#2b9322]/2 blur-[130px] animate-pulse" style={{ animationDuration: "18s" }}></div>

      {/* Glitter particles overlay */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-twinkle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 1.5}px ${p.color}, 0 0 ${p.size * 3.5}px rgba(255, 255, 255, 0.9)`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
