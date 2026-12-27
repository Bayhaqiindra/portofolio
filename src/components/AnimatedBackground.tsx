import { useEffect, useRef } from "react";

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1000, y: -1000 };
    let animationFrame = 0;
    let width = 0;
    let height = 0;
    let particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number }> = [];

    const resize = () => {
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * pixelRatio;
      canvas.height = height * pixelRatio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = Math.min(85, Math.max(28, Math.floor((width * height) / 24000)));
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        radius: Math.random() * 1.5 + 0.5,
      }));
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const connectionDistance = width < 700 ? 105 : 145;

      particles.forEach((particle, index) => {
        if (!reducedMotion) {
          particle.x += particle.vx;
          particle.y += particle.vy;
          if (particle.x < -20 || particle.x > width + 20) particle.vx *= -1;
          if (particle.y < -20 || particle.y > height + 20) particle.vy *= -1;

          const dx = pointer.x - particle.x;
          const dy = pointer.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 150 && distance > 0) {
            particle.x -= (dx / distance) * 0.14;
            particle.y -= (dy / distance) * 0.14;
          }
        }

        const outer = particle.radius * 2.6;
        const inner = particle.radius * 0.55;
        context.beginPath();
        context.moveTo(particle.x, particle.y - outer);
        context.quadraticCurveTo(particle.x + inner, particle.y - inner, particle.x + outer, particle.y);
        context.quadraticCurveTo(particle.x + inner, particle.y + inner, particle.x, particle.y + outer);
        context.quadraticCurveTo(particle.x - inner, particle.y + inner, particle.x - outer, particle.y);
        context.quadraticCurveTo(particle.x - inner, particle.y - inner, particle.x, particle.y - outer);
        context.closePath();
        context.fillStyle = index % 3 === 0 ? "rgba(255, 255, 255, 0.72)" : index % 3 === 1 ? "rgba(169, 139, 255, 0.68)" : "rgba(56, 189, 248, 0.62)";
        context.fill();

        for (let nextIndex = index + 1; nextIndex < particles.length; nextIndex += 1) {
          const next = particles[nextIndex];
          const dx = particle.x - next.x;
          const dy = particle.y - next.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < connectionDistance) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(next.x, next.y);
            context.strokeStyle = `rgba(196, 181, 253, ${0.12 * (1 - distance / connectionDistance)})`;
            context.lineWidth = 0.7;
            context.stroke();
          }
        }
      });

      if (!reducedMotion) animationFrame = requestAnimationFrame(draw);
    };

    const handlePointerMove = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const clearPointer = () => {
      pointer.x = -1000;
      pointer.y = -1000;
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerleave", clearPointer);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", clearPointer);
    };
  }, []);

  return <canvas ref={canvasRef} className="animated-background" aria-hidden="true" />;
}
