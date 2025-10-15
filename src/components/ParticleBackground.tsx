import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  opacity: number;
  angle: number;
  speed: number;
}

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animationFrameRef = useRef<number>();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      const particles: Particle[] = [];
      const particleCount = 60;
      const colors = [
        'rgba(255, 255, 255, 0.9)',
        'rgba(255, 255, 255, 0.8)',
        'rgba(240, 248, 255, 0.9)',
        'rgba(248, 250, 252, 0.8)',
        'rgba(255, 250, 250, 0.9)',
      ];

      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 2,
          vy: (Math.random() - 0.5) * 2,
          size: Math.random() * 8 + 3,
          color: colors[Math.floor(Math.random() * colors.length)],
          opacity: Math.random() * 0.6 + 0.4,
          angle: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.5 + 0.2,
        });
      }
      particlesRef.current = particles;
    };

    const drawParticles = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle) => {
        const pulseIntensity =
          1 + Math.sin(Date.now() * 0.003 + particle.x * 0.01) * 0.4;
        const shineIntensity =
          1 + Math.sin(Date.now() * 0.004 + particle.y * 0.01) * 0.3;

        // Outer glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${0.08 * pulseIntensity})`;
        ctx.shadowBlur = particle.size * 25;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.6)';
        ctx.globalAlpha = particle.opacity * 0.4;
        ctx.fill();

        // Mid glow
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 1.8, 0, Math.PI * 2);
        ctx.fillStyle = particle.color.replace(
          /[\d\.]+\)$/g,
          `${0.3 * shineIntensity})`
        );
        ctx.shadowBlur = particle.size * 15;
        ctx.shadowColor = particle.color;
        ctx.globalAlpha = particle.opacity * 0.6;
        ctx.fill();

        // Core
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity * 0.9;
        ctx.shadowBlur = particle.size * 10;
        ctx.shadowColor = particle.color;
        ctx.fill();

        // Inner shine
        ctx.beginPath();
        ctx.arc(
          particle.x - particle.size * 0.2,
          particle.y - particle.size * 0.2,
          particle.size * 0.4,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(255, 255, 255, ${0.9 * shineIntensity})`;
        ctx.globalAlpha = particle.opacity;
        ctx.shadowBlur = particle.size * 8;
        ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
        ctx.fill();

        // Sparkle for bright particles
        if (particle.color.includes('255, 255, 255')) {
          const sparkleSize = particle.size * 0.15;
          ctx.beginPath();
          ctx.arc(
            particle.x + particle.size * 0.3,
            particle.y + particle.size * 0.3,
            sparkleSize,
            0,
            Math.PI * 2
          );
          ctx.fillStyle = `rgba(255, 255, 255, ${
            0.8 * Math.sin(Date.now() * 0.006 + particle.x)
          })`;
          ctx.globalAlpha = particle.opacity * 0.7;
          ctx.shadowBlur = sparkleSize * 10;
          ctx.shadowColor = 'rgba(255, 255, 255, 0.8)';
          ctx.fill();
        }
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };

    const updateParticles = () => {
      const time = Date.now() * 0.001;
      particlesRef.current.forEach((particle, index) => {
        particle.angle += particle.speed * 0.02;
        particle.x += Math.sin(particle.angle) * 0.5 + particle.vx * 0.3;
        particle.y += Math.cos(particle.angle) * 0.3 + particle.vy * 0.3;

        if (particle.x < -particle.size) particle.x = canvas.width + particle.size;
        if (particle.x > canvas.width + particle.size) particle.x = -particle.size;
        if (particle.y < -particle.size) particle.y = canvas.height + particle.size;
        if (particle.y > canvas.height + particle.size) particle.y = -particle.size;

        particle.opacity = 0.4 + Math.sin(time * 2 + index * 0.5) * 0.3;

        const baseSizeVariation = 1 + Math.sin(time * 1.5 + index * 0.3) * 0.2;
        particle.size = particle.size * 0.95 + baseSizeVariation * 0.05;
      });
    };

    const animate = () => {
      updateParticles();
      drawParticles();
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    createParticles();
    animate();

    const handleResize = () => {
      resizeCanvas();
      createParticles();
    };

    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="particle-canvas"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 1,
      }}
    />
  );
};

export default ParticleBackground;