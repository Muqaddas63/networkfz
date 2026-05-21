import { useEffect, useRef } from "react";

export default function CanvasBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Handle resize
    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Track mouse
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = e.clientX;
      mouseRef.current.targetY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Grid particles definition
    const rows = 28;
    const cols = 28;
    const particles: Array<{
      x: number;
      y: number;
      ox: number;
      oy: number;
      size: number;
      color: string;
      speed: number;
      angle: number;
    }> = [];

    // Initialize network grid
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Distribute in 3D grid spacing
        const ox = (c / (cols - 1)) * width;
        const oy = (r / (rows - 1)) * height;
        particles.push({
          x: ox,
          y: oy,
          ox: ox,
          oy: oy,
          size: Math.random() * 1.8 + 0.8,
          color: Math.random() > 0.6 ? "rgba(183, 65, 14, 0.45)" : "rgba(74, 4, 4, 0.55)",
          speed: Math.random() * 0.4 + 0.1,
          angle: Math.random() * Math.PI * 2,
        });
      }
    }

    // Additional floating stars/particles
    const floaters: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
    }> = [];
    for (let i = 0; i < 45; i++) {
      floaters.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 1,
        color: Math.random() > 0.4 ? "rgba(226, 125, 108, 0.35)" : "rgba(183, 65, 14, 0.5)",
        alpha: Math.random() * 0.6 + 0.2,
      });
    }

    // Render loop
    let tick = 0;
    const render = () => {
      tick++;

      // Smooth mouse interpolation
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.08;

      ctx.fillStyle = "rgba(11, 2, 2, 0.12)"; // Trail fade
      ctx.fillRect(0, 0, width, height);

      // Draw faint structural layout circles (3D hologram radar lines)
      ctx.strokeStyle = "rgba(183, 65, 14, 0.03)";
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = "rgba(74, 4, 4, 0.04)";
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, Math.min(width, height) * 0.2, 0, Math.PI * 2);
      ctx.stroke();

      // Render & update floaters
      floaters.forEach((f) => {
        f.x += f.vx;
        f.y += f.vy;

        // Wrap around borders
        if (f.x < 0) f.x = width;
        if (f.x > width) f.x = 0;
        if (f.y < 0) f.y = height;
        if (f.y > height) f.y = 0;

        // Mouse interaction for floaters
        const dx = mouseRef.current.x - f.x;
        const dy = mouseRef.current.y - f.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 120) {
          const force = (120 - dist) / 120;
          f.x -= (dx / dist) * force * 1.5;
          f.y -= (dy / dist) * force * 1.5;
        }

        ctx.fillStyle = f.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "rgba(183, 65, 14, 0.4)";
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow
      });

      // Render & update grid particles
      particles.forEach((p, idx) => {
        // Drift base position slightly
        p.angle += 0.002;
        const baseOffsetX = Math.cos(p.angle) * 3;
        const baseOffsetY = Math.sin(p.angle) * 3;
        const currentOx = p.ox + baseOffsetX;
        const currentOy = p.oy + baseOffsetY;

        // Mouse displacement
        const dx = mouseRef.current.x - currentOx;
        const dy = mouseRef.current.y - currentOy;
        const dist = Math.hypot(dx, dy);
        let dispX = 0;
        let dispY = 0;

        if (dist < 200) {
          const force = (200 - dist) / 200;
          dispX = -(dx / dist) * force * 30;
          dispY = -(dy / dist) * force * 30;
        }

        p.x = currentOx + dispX;
        p.y = currentOy + dispY;

        // Render point
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect near neighbors
        // Connect to right neighbor
        if ((idx + 1) % cols !== 0) {
          const right = particles[idx + 1];
          const distRight = Math.hypot(p.x - right.x, p.y - right.y);
          if (distRight < 60) {
            ctx.strokeStyle = `rgba(183, 65, 14, ${(1 - distRight / 60) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(right.x, right.y);
            ctx.stroke();
          }
        }
        // Connect to bottom neighbor
        if (idx + cols < particles.length) {
          const bottom = particles[idx + cols];
          const distBottom = Math.hypot(p.x - bottom.x, p.y - bottom.y);
          if (distBottom < 60) {
            ctx.strokeStyle = `rgba(183, 65, 14, ${(1 - distBottom / 60) * 0.12})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(bottom.x, bottom.y);
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 -z-20 pointer-events-none opacity-85 block bg-[#050101]"
    />
  );
}
