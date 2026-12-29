import { useEffect, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";

interface Node3D {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  radius: number;
  accent: "cyan" | "blue" | "purple";
}

export default function HeroNetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let animationId = 0;
    let isVisible = true;
    let width = 0;
    let height = 0;
    let pointerX = 0;
    let pointerY = 0;

    const nodeCount = window.innerWidth < 768 ? 28 : 48;
    const accents: Array<"cyan" | "blue" | "purple"> = ["cyan", "blue", "purple"];

    const nodes: Node3D[] = Array.from({ length: nodeCount }, (_, i) => ({
      x: (Math.random() - 0.5) * 620,
      y: (Math.random() - 0.5) * 420,
      z: (Math.random() - 0.5) * 320,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      vz: (Math.random() - 0.5) * 0.22,
      radius: 1.6 + (i % 3) * 0.65,
      accent: accents[i % accents.length],
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 24;
      pointerY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 18;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const isLight = resolvedTheme === "light";

    const colorMap: Record<Node3D["accent"], string> = isLight
      ? {
          cyan: "14, 116, 144",
          blue: "29, 78, 216",
          purple: "109, 40, 217",
        }
      : {
          cyan: "34, 211, 238",
          blue: "59, 130, 246",
          purple: "139, 92, 246",
        };

    const lineRgb = isLight ? "29, 78, 216" : "56, 189, 248";

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const focalLength = 460;
      const centerX = width * 0.62 + pointerX;
      const centerY = height * 0.48 + pointerY;

      const projected = nodes.map((node) => {
        if (!reducedMotion) {
          node.x += node.vx;
          node.y += node.vy;
          node.z += node.vz;

          if (node.x > 340 || node.x < -340) node.vx *= -1;
          if (node.y > 230 || node.y < -230) node.vy *= -1;
          if (node.z > 180 || node.z < -180) node.vz *= -1;
        }

        const scale = focalLength / (focalLength + node.z + 220);
        return {
          sx: centerX + node.x * scale,
          sy: centerY + node.y * scale,
          scale,
          node,
        };
      });

      // Draw connections
      const maxDist = 145;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isLight ? 0.18 : 0.22) * Math.min(a.scale, b.scale);
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      for (const p of projected) {
        const rgb = colorMap[p.node.accent];
        const alpha = Math.min(0.85, 0.35 + p.scale * 0.45);
        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, p.node.radius * p.scale, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (isVisible && !document.hidden) {
        drawFrame();
      }
      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(tick);
      }
    };

    drawFrame();
    if (!reducedMotion) {
      animationId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      observer.disconnect();
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      className="hero-network-canvas"
      aria-hidden="true"
    />
  );
}
