import React, { useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

const PARTICLE_COUNT = 70;
const PARTICLE_SIZE = 2;
const MAX_VELOCITY = 0.3;

function randomRange(min, max) {
  return Math.random() * (max - min) + min;
}

function createParticle(canvasWidth, canvasHeight) {
  return {
    x: randomRange(0, canvasWidth),
    y: randomRange(0, canvasHeight),
    vx: randomRange(-MAX_VELOCITY, MAX_VELOCITY),
    vy: randomRange(-MAX_VELOCITY, MAX_VELOCITY),
    size: PARTICLE_SIZE,
    alpha: randomRange(0.1, 0.6),
    alphaDirection: 1
  };
}

export default function ParticleBackground() {
  const canvasRef = useRef(null);
  const animationFrameId = useRef(null);
  const particles = useRef([]);

  const controls = useAnimation();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = canvas.clientWidth * window.devicePixelRatio;
    let height = canvas.clientHeight * window.devicePixelRatio;

    canvas.width = width;
    canvas.height = height;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    particles.current = Array.from({ length: PARTICLE_COUNT }, () =>
      createParticle(canvas.clientWidth, canvas.clientHeight)
    );

    function draw() {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

      particles.current.forEach(p => {
        
        p.x += p.vx;
        p.y += p.vy;

        
        if (p.x <= 0 || p.x >= canvas.clientWidth) p.vx *= -1;
        if (p.y <= 0 || p.y >= canvas.clientHeight) p.vy *= -1;

        
        p.alpha += 0.005 * p.alphaDirection;
        if (p.alpha >= 0.6) p.alphaDirection = -1;
        if (p.alpha <= 0.1) p.alphaDirection = 1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(14, 165, 233, ${p.alpha.toFixed(2)})`;
        ctx.shadowColor = "rgba(14, 165, 233, 0.4)";
        ctx.shadowBlur = 6;
        ctx.fill();
      });

      for (let i = 0; i < particles.current.length; i++) {
        for (let j = i + 1; j < particles.current.length; j++) {
          const p1 = particles.current[i];
          const p2 = particles.current[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 100) {
            const alpha = 0.15 * (1 - dist / 100);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(14, 165, 233, ${alpha.toFixed(2)})`;
            ctx.lineWidth = 1;
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
    }

    function animate() {
      draw();
      animationFrameId.current = requestAnimationFrame(animate);
    }

    animate();

    function handleResize() {
      width = canvas.clientWidth * window.devicePixelRatio;
      height = canvas.clientHeight * window.devicePixelRatio;
      canvas.width = width;
      canvas.height = height;
      ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      particles.current = Array.from({ length: PARTICLE_COUNT }, () =>
        createParticle(canvas.clientWidth, canvas.clientHeight)
      );
    }

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId.current);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <motion.canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none select-none"
      initial={{ opacity: 0.3 }}
      animate={{ opacity: 0.4 }}
      transition={{ duration: 2, yoyo: Infinity, ease: "easeInOut" }}
    />
  );
}
