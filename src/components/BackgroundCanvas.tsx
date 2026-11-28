import { useEffect, useRef } from 'react';

export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const mouse = { x: -1000, y: -1000, radius: 220 };
    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Particle Bubbles (Larger size & stronger glow)
    class Bubble {
      x: number;
      y: number;
      originX: number;
      originY: number;
      radius: number;
      vx: number;
      vy: number;
      color: string;
      alpha: number;

      constructor(x: number, y: number, radius: number) {
        this.x = this.originX = x;
        this.y = this.originY = y;
        this.radius = radius;
        this.vx = 0;
        this.vy = 0;
        this.alpha = Math.random() * 0.45 + 0.25;
        this.color = Math.random() > 0.25 ? '99, 102, 241' : '59, 130, 246'; // Indigo or Blue
      }

      update() {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.vx -= (dx / dist) * force * 7 + (Math.random() - 0.5) * 5;
          this.vy -= (dy / dist) * force * 7 + (Math.random() - 0.5) * 5;
        }

        // Spring back to origin
        this.vx += (this.originX - this.x) * 0.045;
        this.vy += (this.originY - this.y) * 0.045;
        this.vx *= 0.84;
        this.vy *= 0.84;

        this.x += this.vx;
        this.y += this.vy;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
        ctx.shadowColor = `rgba(${this.color}, 0.8)`;
        ctx.shadowBlur = 12;
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }
    }

    const bubbles: Bubble[] = [];
    const spacing = 95;
    for (let x = 50; x < width; x += spacing) {
      for (let y = 50; y < height; y += spacing) {
        if (Math.random() > 0.3) {
          bubbles.push(new Bubble(x + (Math.random() - 0.5) * 30, y + (Math.random() - 0.5) * 30, Math.random() * 5 + 3));
        }
      }
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
      ctx.lineWidth = 1;
      const gridSize = 70;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update and draw bubbles
      bubbles.forEach(b => {
        b.update();
        b.draw();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-90"
    />
  );
}
