import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { OrbitItem } from '../types';

interface AIPACoreProps {
  size?: number;
  color?: string;
  particleCount?: number;
  rotationSpeed?: number;
  enableRipple?: boolean;
  orbitItems?: OrbitItem[];
}

export default function AIPACore({
  size = 400,
  color = '#D4AF37', // Gold
  particleCount = 1200,
  rotationSpeed = 0.001,
  enableRipple = true,
  orbitItems = []
}: AIPACoreProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const mouseRef = useRef({ x: 0, y: 0, active: false });
  const rippleRef = useRef({ radius: 0, active: false, x: 0, y: 0, time: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI displays
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const cx = size / 2;
    const cy = size / 2;
    const radius = size * 0.35; // Sphere radius

    // Generate points on a sphere using Fibonacci lattice
    const points: { x: number; y: number; z: number }[] = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle
    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;
      points.push({
        x: Math.cos(theta) * r,
        y: y,
        z: Math.sin(theta) * r,
      });
    }

    let animationFrameId: number;
    let angle = 0;

    const render = (time: number) => {
      ctx.clearRect(0, 0, size, size);
      
      angle += rotationSpeed;
      if (isHovered && enableRipple) {
        angle += rotationSpeed * 0.5; // Slightly faster when hovered
      }

      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      // Handle ripple logic
      if (rippleRef.current.active) {
        rippleRef.current.radius += 0.05; // Ripple expansion speed
        rippleRef.current.time += 0.1;
        if (rippleRef.current.radius > 3) { // Max ripple extent
          rippleRef.current.active = false;
        }
      }

      points.forEach((p, i) => {
        // Rotate around Y axis
        const rx = p.x * cos - p.z * sin;
        const rz = p.x * sin + p.z * cos;
        const ry = p.y;

        // Base particle scale
        let particleScale = 1;

        // Apply ripple physics
        if (rippleRef.current.active && enableRipple) {
          // Calculate distance from ripple origin (in normalized sphere space)
          const dx = rx - rippleRef.current.x;
          const dy = ry - rippleRef.current.y;
          const dz = rz - 1; // Assuming ripple comes from front
          const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
          
          // If within the ripple ring
          const rippleThickness = 0.4;
          const distFromRipple = Math.abs(dist - rippleRef.current.radius);
          if (distFromRipple < rippleThickness) {
            // Sine wave displacement
            const wave = Math.sin((1 - distFromRipple/rippleThickness) * Math.PI);
            particleScale += wave * 0.5 * Math.max(0, 1 - rippleRef.current.radius / 3);
          }
        } else if (isHovered && enableRipple) {
            // Gentle ambient shimmer when hovered but no active ripple
            particleScale += Math.sin(time * 0.005 + i) * 0.15;
        }

        // 3D to 2D projection
        const zOff = 2; // Camera distance
        const perspective = zOff / (zOff + rz);
        const px = cx + rx * radius * perspective * particleScale;
        const py = cy + ry * radius * perspective * particleScale;

        // Draw particle
        const alpha = Math.max(0.1, Math.min(1, perspective - 0.2));
        const pSize = Math.max(0.5, 1.2 * perspective * particleScale);

        ctx.fillStyle = color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(px, py, pSize, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render(0);

    return () => cancelAnimationFrame(animationFrameId);
  }, [size, color, particleCount, rotationSpeed, isHovered, enableRipple]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    // Normalize coordinates to -1 to 1 relative to center
    const x = ((e.clientX - rect.left) / size) * 2 - 1;
    const y = ((e.clientY - rect.top) / size) * 2 - 1;
    mouseRef.current = { x, y, active: true };
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (enableRipple) {
      rippleRef.current = { 
        active: true, 
        radius: 0, 
        x: mouseRef.current.x, 
        y: mouseRef.current.y,
        time: 0
      };
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseRef.current.active = false;
  };

  return (
    <div 
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <canvas 
        ref={canvasRef} 
        className="pointer-events-none"
        style={{
          filter: 'drop-shadow(0 0 20px rgba(212, 175, 55, 0.2))'
        }}
      />
      
      {/* Orbiting Icons */}
      {orbitItems.map((item, index) => {
        const angleOffset = (index / orbitItems.length) * Math.PI * 2;
        const IconComponent = Icons[item.icon as keyof typeof Icons] as React.ElementType;
        const orbitRadius = size * 0.45;

        return (
          <motion.div
            key={index}
            className="absolute flex flex-col items-center justify-center gap-2 pointer-events-none"
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 20 + index * 2, // Slightly different speeds
              repeat: Infinity,
              ease: "linear",
            }}
            style={{
              width: size,
              height: size,
            }}
          >
            <motion.div 
              className="absolute glass rounded-full p-3 text-primary flex items-center justify-center shadow-lg pointer-events-auto cursor-help"
              style={{
                top: '50%',
                left: '50%',
                x: Math.cos(angleOffset) * orbitRadius - 24, // 24 is half of expected width (approx)
                y: Math.sin(angleOffset) * orbitRadius - 24,
              }}
              whileHover={{ scale: 1.1, backgroundColor: 'rgba(212, 175, 55, 0.15)' }}
              // Counter rotate to keep icons upright
              animate={{ rotate: -360 }}
              transition={{
                 duration: 20 + index * 2,
                 repeat: Infinity,
                 ease: "linear",
              }}
            >
              {IconComponent && <IconComponent size={20} />}
              <span className="absolute -bottom-8 whitespace-nowrap text-xs font-medium text-text-muted opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                {item.label}
              </span>
            </motion.div>
          </motion.div>
        );
      })}
      
      {/* Central glow */}
      <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full pointer-events-none mix-blend-screen" />
    </div>
  );
}
