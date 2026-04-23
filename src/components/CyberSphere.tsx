"use client";

import { useEffect, useRef, useMemo } from "react";
import { animate, stagger } from "animejs";

interface Point3D {
  x: number;
  y: number;
  z: number;
}

function fibonacciSphere(samples: number, radius: number): Point3D[] {
  const points: Point3D[] = [];
  const phi = Math.PI * (Math.sqrt(5) - 1);

  for (let i = 0; i < samples; i++) {
    const y = 1 - (i / (samples - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = phi * i;
    points.push({
      x: Math.cos(theta) * r * radius,
      y: y * radius,
      z: Math.sin(theta) * r * radius,
    });
  }
  return points;
}

function rotateY(point: Point3D, angle: number): Point3D {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return { x: point.x * cos + point.z * sin, y: point.y, z: -point.x * sin + point.z * cos };
}

function rotateX(point: Point3D, angle: number): Point3D {
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  return { x: point.x, y: point.y * cos - point.z * sin, z: point.y * sin + point.z * cos };
}

function project(point: Point3D, cx: number, cy: number, fov: number) {
  const z = point.z + fov;
  const scale = fov / z;
  return { x: point.x * scale + cx, y: point.y * scale + cy, scale };
}

function buildConnections(points: Point3D[], maxDistance: number): [number, number][] {
  const connections: [number, number][] = [];
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x;
      const dy = points[i].y - points[j].y;
      const dz = points[i].z - points[j].z;
      if (Math.sqrt(dx * dx + dy * dy + dz * dz) < maxDistance) {
        connections.push([i, j]);
      }
    }
  }
  return connections;
}

interface CyberSphereProps {
  scrollPercentage: number;
  size?: number;
  onRotationY?: (rotY: number) => void;
}

export default function CyberSphere({ scrollPercentage, size = 400, onRotationY }: CyberSphereProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const opacityRef = useRef(0);
  const pulseRef = useRef(0);
  const hasAnimatedRef = useRef(false);

  // Drag rotation state
  const dragRotYRef = useRef(0);
  const dragRotXRef = useRef(0);
  const velYRef = useRef(0);
  const velXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastMXRef = useRef(0);
  const lastMYRef = useRef(0);

  const { points, connections } = useMemo(() => {
    const pts = fibonacciSphere(80, size * 0.35);
    const conns = buildConnections(pts, size * 0.22);
    return { points: pts, connections: conns };
  }, [size]);

  // Entrance animation
  useEffect(() => {
    if (hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const proxy = { opacity: 0 };
    animate(proxy, {
      opacity: 1,
      duration: 2000,
      ease: "outExpo",
      onUpdate: () => { opacityRef.current = proxy.opacity; },
    });

    const pulseProxy = { value: 0 };
    animate(pulseProxy, {
      value: [0, 1],
      duration: 3000,
      loop: true,
      alternate: true,
      ease: "inOutSine",
      onUpdate: () => { pulseRef.current = pulseProxy.value; },
    });

    const nodeProxies = points.map(() => ({ scale: 0 }));
    animate(nodeProxies, {
      scale: 1,
      duration: 1500,
      delay: stagger(20, { from: "center" }),
      ease: "outElastic(1, .6)",
    });
  }, [points]);

  // Drag handlers
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const onMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      lastMXRef.current = e.clientX;
      lastMYRef.current = e.clientY;
      velXRef.current = 0;
      velYRef.current = 0;
      canvas.style.cursor = "grabbing";
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDraggingRef.current) return;
      const dx = e.clientX - lastMXRef.current;
      const dy = e.clientY - lastMYRef.current;
      velYRef.current = dx * 0.005;
      velXRef.current = dy * 0.005;
      dragRotYRef.current += dx * 0.005;
      dragRotXRef.current += dy * 0.005;
      lastMXRef.current = e.clientX;
      lastMYRef.current = e.clientY;
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
      canvas.style.cursor = "grab";
    };

    const onTouchStart = (e: TouchEvent) => {
      const t = e.touches[0];
      isDraggingRef.current = true;
      lastMXRef.current = t.clientX;
      lastMYRef.current = t.clientY;
      velXRef.current = 0;
      velYRef.current = 0;
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!isDraggingRef.current) return;
      const t = e.touches[0];
      const dx = t.clientX - lastMXRef.current;
      const dy = t.clientY - lastMYRef.current;
      velYRef.current = dx * 0.005;
      velXRef.current = dy * 0.005;
      dragRotYRef.current += dx * 0.005;
      dragRotXRef.current += dy * 0.005;
      lastMXRef.current = t.clientX;
      lastMYRef.current = t.clientY;
    };

    const onTouchEnd = () => { isDraggingRef.current = false; };

    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    canvas.addEventListener("touchstart", onTouchStart, { passive: true });
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchend", onTouchEnd);

    return () => {
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  // Render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const fov = size * 0.8;
    let autoRotation = 0;

    function render() {
      if (!ctx) return;
      ctx.clearRect(0, 0, size, size);

      const globalOpacity = opacityRef.current;
      if (globalOpacity < 0.01) {
        animationRef.current = requestAnimationFrame(render);
        return;
      }

      if (!isDraggingRef.current) {
        dragRotYRef.current += velYRef.current;
        dragRotXRef.current += velXRef.current;
        velYRef.current *= 0.92;
        velXRef.current *= 0.92;
        autoRotation += 0.003;
      }

      onRotationY?.(dragRotYRef.current + autoRotation);

      const scrollAngle = (scrollPercentage / 100) * Math.PI * 2;
      const tiltAngle = Math.sin(autoRotation * 0.5) * 0.15 + dragRotXRef.current;

      const projected = points.map((p) => {
        let rotated = rotateY(p, scrollAngle + autoRotation + dragRotYRef.current);
        rotated = rotateX(rotated, tiltAngle);
        return project(rotated, cx, cy, fov);
      });

      ctx.lineWidth = 0.8;
      for (const [i, j] of connections) {
        const a = projected[i];
        const b = projected[j];
        const avgScale = (a.scale + b.scale) * 0.5;
        const depthAlpha = Math.max(0, Math.min(1, (avgScale - 0.6) * 2.5));
        const alpha = depthAlpha * 0.35 * globalOpacity;
        if (alpha < 0.02) continue;
        ctx.strokeStyle = `hsla(185, 100%, 50%, ${alpha})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      const pulse = pulseRef.current;
      for (let i = 0; i < projected.length; i++) {
        const p = projected[i];
        const depthAlpha = Math.max(0, Math.min(1, (p.scale - 0.6) * 2.5));
        const alpha = depthAlpha * globalOpacity;
        if (alpha < 0.05) continue;
        const nodeRadius = 1.5 * p.scale;

        if (depthAlpha > 0.7) {
          const glowRadius = nodeRadius * (3 + pulse * 2);
          const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, glowRadius);
          gradient.addColorStop(0, `hsla(185, 100%, 60%, ${alpha * 0.4})`);
          gradient.addColorStop(1, "hsla(185, 100%, 50%, 0)");
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(p.x, p.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `hsla(185, 100%, 70%, ${alpha * 0.9})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, nodeRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      const centerGlowSize = size * 0.18 + pulse * size * 0.04;
      const centerGradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, centerGlowSize);
      centerGradient.addColorStop(0, `hsla(185, 100%, 50%, ${0.08 * globalOpacity})`);
      centerGradient.addColorStop(0.5, `hsla(270, 80%, 60%, ${0.03 * globalOpacity})`);
      centerGradient.addColorStop(1, "hsla(185, 100%, 50%, 0)");
      ctx.fillStyle = centerGradient;
      ctx.beginPath();
      ctx.arc(cx, cy, centerGlowSize, 0, Math.PI * 2);
      ctx.fill();

      animationRef.current = requestAnimationFrame(render);
    }

    animationRef.current = requestAnimationFrame(render);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [scrollPercentage, size, points, connections, onRotationY]);

  return (
    <canvas
      ref={canvasRef}
      width={size}
      height={size}
      style={{ width: size, height: size, cursor: "grab" }}
      aria-hidden="true"
    />
  );
}
