
"use client";

import { useEffect, useRef } from "react";

export default function FluidBackground({
  color = { r: 1, g: 0.005, b: 0.015 },
  className = "",
}) {
  const canvasRef = useRef(null);

  const { r, g, b } = color;

  useEffect(() => {
    let active = true;
    let cleanup = () => {};

    async function startFluid() {
      try {
        const { default: WebGLFluid } = await import("webgl-fluid");

        if (!active || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const section = canvas.parentElement;

        WebGLFluid(canvas, {
          TRIGGER: "hover",

          // Reduced simulation workload
          SIM_RESOLUTION: 96,
          DYE_RESOLUTION: 512,

          // Preserve lingering fluid
          DENSITY_DISSIPATION: 0.995,
          VELOCITY_DISSIPATION: 0.08,

          PRESSURE: 0.8,
          PRESSURE_ITERATIONS: 15,
          CURL: 8,

          SPLAT_RADIUS: 0.3,
          SPLAT_FORCE: 3500,
          SPLAT_COUNT: 2,
          SPLAT_COLOR: { r, g, b },

          SHADING: false,
          COLORFUL: false,
          IMMEDIATE: true,
          AUTO: false,
          TRANSPARENT: true,
          BLOOM: false,
          SUNRAYS: false,
        });

        const handlePointerMove = (event) => {
          canvas.dispatchEvent(
            new MouseEvent("mousemove", {
              clientX: event.clientX,
              clientY: event.clientY,
              bubbles: true,
            })
          );
        };

        section.addEventListener("pointermove", handlePointerMove);

        cleanup = () => {
          section.removeEventListener("pointermove", handlePointerMove);
        };
      } catch (error) {
        console.error("Fluid background failed:", error);
      }
    }

    startFluid();

    return () => {
      active = false;
      cleanup();
    };
  }, [r, g, b]);

  return (
    <canvas
      ref={canvasRef}
      className={`fluid-background ${className}`}
    />
  );
}
