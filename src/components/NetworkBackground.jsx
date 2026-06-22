"use client";

import { useEffect, useRef } from "react";

export default function NetworkBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Node count based on screen size (prevent lag on mobile)
    const isMobile = width < 768;
    const count = isMobile ? 35 : 80;
    const connectionDist = isMobile ? 80 : 130;
    const speedMultiplier = 0.25;

    const nodes = [];
    const mouse = { x: null, y: null, radius: 180 };

    // Initialize nodes
    for (let i = 0; i < count; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * speedMultiplier,
        vy: (Math.random() - 0.5) * speedMultiplier,
        radius: Math.random() * 2 + 1.5,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Node connection colors
      const lineColor = "rgba(0, 87, 184, 0.05)";
      const activeLineColor = "rgba(11, 61, 145, 0.15)";
      const nodeColor = "rgba(0, 87, 184, 0.25)";

      // Draw lines & update nodes
      for (let i = 0; i < nodes.length; i++) {
        const n1 = nodes[i];
        
        // Move nodes
        n1.x += n1.vx;
        n1.y += n1.vy;

        // Bounce off walls
        if (n1.x < 0 || n1.x > width) n1.vx *= -1;
        if (n1.y < 0 || n1.y > height) n1.vy *= -1;

        // Interactive mouse attraction
        if (mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - n1.x;
          const dy = mouse.y - n1.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const force = (mouse.radius - dist) / mouse.radius;
            n1.x -= dx * force * 0.015;
            n1.y -= dy * force * 0.015;
          }
        }

        // Draw node dot
        ctx.beginPath();
        ctx.arc(n1.x, n1.y, n1.radius, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        // Connect to other nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n1.x - n2.x;
          const dy = n1.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDist) {
            ctx.beginPath();
            ctx.moveTo(n1.x, n1.y);
            ctx.lineTo(n2.x, n2.y);
            
            // Highlight connections close to mouse
            let active = false;
            if (mouse.x !== null && mouse.y !== null) {
              const m1 = Math.sqrt((mouse.x - n1.x)**2 + (mouse.y - n1.y)**2);
              const m2 = Math.sqrt((mouse.x - n2.x)**2 + (mouse.y - n2.y)**2);
              if (m1 < mouse.radius && m2 < mouse.radius) {
                active = true;
              }
            }

            ctx.strokeStyle = active ? activeLineColor : lineColor;
            ctx.lineWidth = active ? 0.8 : 0.4;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
