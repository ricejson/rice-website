"use client"

import { useEffect, useRef, useState, useCallback } from "react";
import { renderToString } from "react-dom/server";

interface Icon {
  x: number;
  y: number;
  z: number;
  scale: number;
  opacity: number;
  id: number;
}

interface IconCloudProps {
  icons?: React.ReactNode[];
  images?: string[];
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

export function IconCloud({ icons, images }: IconCloudProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [iconPositions, setIconPositions] = useState<Icon[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [targetRotation, setTargetRotation] = useState<{
    x: number;
    y: number;
    startX: number;
    startY: number;
    distance: number;
    startTime: number;
    duration: number;
  } | null>(null);
  const animationFrameRef = useRef<number>(0);
  const rotationRef = useRef({ x: 0, y: 0 });
  const iconCanvasesRef = useRef<HTMLCanvasElement[]>([]);
  const imagesLoadedRef = useRef<boolean[]>([]);
  const isHoveringRef = useRef(false);
  const timeRef = useRef(Date.now());

  // Create offscreen canvases for each icon/image
  useEffect(() => {
    const items = icons || images || [];
    iconCanvasesRef.current = items.map(() => {
      const offscreen = document.createElement("canvas");
      offscreen.width = 40;
      offscreen.height = 40;
      return offscreen;
    });

    items.forEach((item, index) => {
      const offscreen = iconCanvasesRef.current[index];
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      imagesLoadedRef.current[index] = false;

      if (images) {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = images[index];
        img.onload = () => {
          offCtx.clearRect(0, 0, 40, 40);
          offCtx.beginPath();
          offCtx.arc(20, 20, 20, 0, Math.PI * 2);
          offCtx.closePath();
          offCtx.clip();
          offCtx.drawImage(img, 0, 0, 40, 40);
          imagesLoadedRef.current[index] = true;
        };
      } else {
        const svgString = renderToString(item as React.ReactElement);
        const svg = new Blob([svgString], {
          type: "image/svg+xml;charset=utf-8",
        });
        const url = URL.createObjectURL(svg);
        const img = new Image();
        img.onload = () => {
          offCtx.clearRect(0, 0, 40, 40);
          offCtx.drawImage(img, 0, 0, 40, 40);
          imagesLoadedRef.current[index] = true;
          URL.revokeObjectURL(url);
        };
        img.src = url;
      }
    });
  }, [icons, images]);

  // Generate initial positions using Fibonacci sphere
  useEffect(() => {
    const items = icons || images || [];
    if (items.length === 0) return;

    const numIcons = items.length;
    const newIcons: Icon[] = [];
    const offset = 2 / numIcons;
    const increment = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < numIcons; i++) {
      const y = i * offset - 1 + offset / 2;
      const r = Math.sqrt(1 - y * y);
      const phi = i * increment;

      newIcons.push({
        x: Math.cos(phi) * r * 100,
        y: y * 100,
        z: Math.sin(phi) * r * 100,
        scale: 1,
        opacity: 1,
        id: i,
      });
    }

    setIconPositions(newIcons);
  }, [icons, images]);

  // Main animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const now = Date.now();
      const dt = (now - timeRef.current) / 1000;
      timeRef.current = now;

      let rotX: number;
      let rotY: number;

      if (targetRotation) {
        const elapsed = now - targetRotation.startTime;
        const progress = Math.min(1, elapsed / targetRotation.duration);
        const eased = easeOutCubic(progress);

        rotX =
          targetRotation.startX +
          (targetRotation.x - targetRotation.startX) * eased;
        rotY =
          targetRotation.startY +
          (targetRotation.y - targetRotation.startY) * eased;

        if (progress >= 1) setTargetRotation(null);
      } else if (isHoveringRef.current) {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        rotY = ((mousePos.x - centerX) / centerX) * 0.5;
        rotX = ((mousePos.y - centerY) / centerY) * 0.5;
      } else {
        // Auto-rotate when not hovering
        rotationRef.current = {
          x: rotationRef.current.x + dt * 0.15,
          y: rotationRef.current.y + dt * 0.3,
        };
        rotX = rotationRef.current.x;
        rotY = rotationRef.current.y;
      }

      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      iconPositions.forEach((icon) => {
        const x1 = icon.x * cosY - icon.z * sinY;
        const z1 = icon.x * sinY + icon.z * cosY;
        const y2 = icon.y * cosX - z1 * sinX;
        const z2 = icon.y * sinX + z1 * cosX;

        const scale = (z2 + 200) / 300;
        const opacity = Math.max(0.2, Math.min(1, (z2 + 150) / 200));

        const screenX = x1 * (scale * 1.5) + canvas.width / 2;
        const screenY = y2 * (scale * 1.5) + canvas.height / 2;
        const size = 40 * scale;

        const canvasItem = iconCanvasesRef.current[icon.id];
        if (canvasItem && imagesLoadedRef.current[icon.id]) {
          ctx.save();
          ctx.globalAlpha = opacity;
          ctx.drawImage(
            canvasItem,
            screenX - size / 2,
            screenY - size / 2,
            size,
            size,
          );
          ctx.restore();
        } else {
          ctx.beginPath();
          ctx.arc(screenX, screenY, size / 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(59, 130, 246, ${opacity})`;
          ctx.fill();
        }
      });

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animate();
    return () => {
      if (animationFrameRef.current)
        cancelAnimationFrame(animationFrameRef.current);
    };
  }, [iconPositions, mousePos, targetRotation]);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      let closestIndex = -1;
      let minDistance = Infinity;

      for (let i = 0; i < iconPositions.length; i++) {
        const icon = iconPositions[i];
        const cosX = Math.cos(rotationRef.current.x);
        const sinX = Math.sin(rotationRef.current.x);
        const cosY = Math.cos(rotationRef.current.y);
        const sinY = Math.sin(rotationRef.current.y);

        const x1 = icon.x * cosY - icon.z * sinY;
        const z1 = icon.x * sinY + icon.z * cosY;
        const y2 = icon.y * cosX - z1 * sinX;
        const z2 = icon.y * sinX + z1 * cosX;

        const scale = (z2 + 200) / 300;
        const screenX = x1 * (scale * 1.5) + canvas.width / 2;
        const screenY = y2 * (scale * 1.5) + canvas.height / 2;

        const distance = Math.sqrt(
          (x - screenX) ** 2 + (y - screenY) ** 2,
        );
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = i;
        }
      }

      if (closestIndex >= 0 && minDistance < 30) {
        const icon = iconPositions[closestIndex];
        const targetRotY = -Math.atan2(icon.x, icon.z);
        const targetRotX = -Math.atan2(
          icon.y,
          Math.sqrt(icon.x ** 2 + icon.z ** 2),
        );

        setTargetRotation({
          x: targetRotX,
          y: targetRotY,
          startX: rotationRef.current.x,
          startY: rotationRef.current.y,
          distance: minDistance,
          startTime: Date.now(),
          duration: Math.min(2000, Math.max(800, minDistance * 1000)),
        });
      }

      setLastMousePos({ x: e.clientX, y: e.clientY });
      setIsDragging(true);
    },
    [iconPositions],
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });

      if (isDragging) {
        const deltaX = e.clientX - lastMousePos.x;
        const deltaY = e.clientY - lastMousePos.y;
        rotationRef.current = {
          x: rotationRef.current.x + deltaY * 0.002,
          y: rotationRef.current.y + deltaX * 0.002,
        };
        setLastMousePos({ x: e.clientX, y: e.clientY });
      }
    },
    [isDragging, lastMousePos],
  );

  const handleMouseUp = useCallback(() => setIsDragging(false), []);
  const handleMouseEnter = useCallback(() => {
    isHoveringRef.current = true;
  }, []);
  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
    isHoveringRef.current = false;
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={400}
      height={400}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="rounded-lg"
      aria-label="Interactive 3D Icon Cloud"
      role="img"
    />
  );
}
