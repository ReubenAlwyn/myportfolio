
"use client";

import { useRef, useMemo, useEffect } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

function createChromeEnvironment() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;

  const ctx = canvas.getContext("2d");

  const background = ctx.createLinearGradient(0, 0, 0, 512);
  background.addColorStop(0, "#101116");
  background.addColorStop(0.5, "#34343a");
  background.addColorStop(1, "#08090d");

  ctx.fillStyle = background;
  ctx.fillRect(0, 0, 1024, 512);

  function lightPanel(x, y, width, height, color, blur = 35) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
    ctx.restore();
  }

  // White chrome highlights.
  lightPanel(110, 80, 220, 35, "#ffffff", 65);
  lightPanel(470, 130, 280, 24, "#ffffff", 55);
  lightPanel(820, 60, 130, 30, "#ffffff", 60);

  // Crimson reflections.
  lightPanel(250, 330, 230, 15, "#e50c29", 50);
  lightPanel(760, 390, 160, 12, "#a30b25", 40);

  // Cool blue reflection.
  lightPanel(540, 440, 200, 10, "#8a9cff", 35);

  const glow = ctx.createRadialGradient(
    512, 256, 20,
    512, 256, 400
  );

  glow.addColorStop(0, "rgba(190,195,215,0.25)");
  glow.addColorStop(1, "rgba(0,0,0,0)");

  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1024, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.mapping = THREE.EquirectangularReflectionMapping;
  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

function Sphere() {
  const meshRef = useRef(null);

  const dragging = useRef(false);
  const previousPointer = useRef({ x: 0, y: 0 });

  // Mouse velocity and deformation energy.
 const velocity = useRef(new THREE.Vector2(0, 0));
const energy = useRef(0);

const squash = useRef(0);
const squashVelocity = useRef(0);

const wobble = useRef(0);
const wobbleVelocity = useRef(0);

  const { scene } = useThree();

  const environment = useMemo(
    () => createChromeEnvironment(),
    []
  );

  useEffect(() => {
    scene.environment = environment;

    return () => {
      scene.environment = null;
      environment.dispose();
    };
  }, [scene, environment]);

  // Create the original sculpted sphere.
  const geometry = useMemo(() => {
    const geo = new THREE.SphereGeometry(1, 160, 160);
    const positions = geo.attributes.position;

    const features = [
      [1, 0.25, 0.15, 0.105, 0.30],
      [-0.8, 0.55, 0.3, -0.075, 0.22],
      [0.2, -0.85, 0.45, 0.11, 0.25],
      [-0.75, -0.35, -0.55, 0.09, 0.28],
      [0.45, 0.25, -0.85, -0.085, 0.24],
      [-0.2, 0.9, -0.3, 0.075, 0.25],
      [0.3, -0.35, 0.9, -0.07, 0.20],
    ].map(([x, y, z, strength, spread]) => ({
      direction: new THREE.Vector3(x, y, z).normalize(),
      strength,
      spread,
    }));

    for (let i = 0; i < positions.count; i++) {
      const direction = new THREE.Vector3(
        positions.getX(i),
        positions.getY(i),
        positions.getZ(i)
      ).normalize();

      let displacement = 0;

      for (const feature of features) {
        const dot = direction.dot(feature.direction);

        displacement +=
          feature.strength *
          Math.exp(-(1 - dot) / feature.spread);
      }

      displacement +=
        0.012 *
        Math.sin(direction.x * 7 + direction.z * 3) *
        Math.sin(direction.y * 5 - direction.z * 4);

      const radius = 1 + displacement;

      positions.setXYZ(
        i,
        direction.x * radius,
        direction.y * radius,
        direction.z * radius
      );
    }

    geo.computeVertexNormals();

    // Save the original positions for animation.
    geo.userData.basePositions = new Float32Array(
      positions.array
    );

    return geo;
  }, []);

 
useFrame((state, delta) => {
  if (!meshRef.current) return;

  const mesh = meshRef.current;
  const positions = geometry.attributes.position;
  const base = geometry.userData.basePositions;

  const time = state.clock.elapsedTime;

  // Keep physics stable if the frame rate drops.
  const dt = Math.min(delta, 0.033);

  // Mouse velocity gradually slows down.
  velocity.current.multiplyScalar(
    Math.exp(-2.2 * dt)
  );

  const speed = Math.min(
    velocity.current.length(),
    2.5
  );

  energy.current = Math.max(
    speed,
    energy.current * Math.exp(-1.1 * dt)
  );

  // Elastic spring physics.
  const targetSquash = Math.min(speed * 0.16, 0.32);

  squashVelocity.current +=
    (targetSquash - squash.current) * 14 * dt;

  squashVelocity.current *= Math.exp(-4.5 * dt);
  squash.current += squashVelocity.current * dt;

  // Secondary jelly wobble.
  wobbleVelocity.current +=
    (-wobble.current * 12 - wobbleVelocity.current * 4) * dt;

  wobble.current += wobbleVelocity.current * dt;

  const vx = velocity.current.x;
  const vy = velocity.current.y;

  const directionLength = Math.sqrt(vx * vx + vy * vy) + 0.0001;

  const dirX = vx / directionLength;
  const dirY = vy / directionLength;

  for (let i = 0; i < positions.count; i++) {
    const index = i * 3;

    const bx = base[index];
    const by = base[index + 1];
    const bz = base[index + 2];

    const length = Math.sqrt(
      bx * bx + by * by + bz * bz
    );

    const nx = bx / length;
    const ny = by / length;
    const nz = bz / length;

    // Alignment with mouse direction.
    const alignment = nx * dirX + ny * dirY;

    // Broad stretching and compression.
    const stretch =
      alignment * squash.current * 0.8;

    // Squish across the perpendicular axis.
    const perpendicular = -nx * dirY + ny * dirX;

    const compression =
      -Math.abs(perpendicular) * squash.current * 0.18;

    // Traveling liquid ripples.
    const wave =
      Math.sin(alignment * 16 - time * 11) *
      energy.current * 0.055;

    const secondaryWave =
      Math.sin(
        time * 5 + nx * 9 + ny * 7 + nz * 8
      ) * 0.012;

    // Organic idle movement.
    const idle =
      Math.sin(
        time * 1.6 +
        nx * 4 +
        ny * 3 +
        nz * 5
      ) * 0.012;

    // Secondary oscillation after fast movements.
    const jelly =
      wobble.current *
      Math.sin(nx * 5 + ny * 4 + nz * 3);

    const deformation =
      stretch +
      compression +
      wave +
      secondaryWave +
      idle +
      jelly;

    positions.setXYZ(
      i,
      bx + nx * deformation,
      by + ny * deformation,
      bz + nz * deformation
    );
  }

  positions.needsUpdate = true;
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();

  // Natural idle rotation.
  if (!dragging.current) {
    mesh.rotation.y += dt * 0.12;

    mesh.rotation.x +=
      (0.08 - mesh.rotation.x) * dt * 0.35;
  }
});


  const handlePointerDown = (event) => {
    event.stopPropagation();

    dragging.current = true;

    previousPointer.current = {
      x: event.clientX,
      y: event.clientY,
    };

    event.target.setPointerCapture(event.pointerId);
  };

  
const handlePointerMove = (event) => {
  if (!dragging.current || !meshRef.current) return;

  const deltaX =
    event.clientX - previousPointer.current.x;

  const deltaY =
    event.clientY - previousPointer.current.y;

  // Mouse velocity creates the liquid deformation.
  velocity.current.x = THREE.MathUtils.clamp(
    velocity.current.x + deltaX * 0.004,
    -2,
    2
  );

  velocity.current.y = THREE.MathUtils.clamp(
    velocity.current.y + deltaY * 0.004,
    -2,
    2
  );

  const speed = velocity.current.length();

  // Trigger a springy wobble on quick movements.
  wobbleVelocity.current +=
    Math.min(speed * 0.025, 0.12);

  energy.current = Math.max(
    energy.current,
    Math.min(speed, 2.5)
  );

  // Preserve rotation interaction.
  meshRef.current.rotation.y += deltaX * 0.008;
  meshRef.current.rotation.x += deltaY * 0.008;

  previousPointer.current = {
    x: event.clientX,
    y: event.clientY,
  };
};


  const handlePointerUp = (event) => {
    dragging.current = false;

    if (event.target.hasPointerCapture(event.pointerId)) {
      event.target.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <>
      <ambientLight intensity={0.2} />

      <directionalLight
        position={[4, 5, 5]}
        intensity={4}
        color="#ffffff"
      />

      <directionalLight
        position={[-4, 1, 3]}
        intensity={5}
        color="#ff193b"
      />

      <directionalLight
        position={[1, -4, -3]}
        intensity={3}
        color="#b6c5ff"
      />

      <pointLight
        position={[0, 3, 4]}
        intensity={25}
        color="#ffffff"
      />

      <pointLight
        position={[-3, -1, 2]}
        intensity={12}
        color="#e50c29"
      />

      <mesh
  ref={meshRef}
  geometry={geometry}
  scale={0.72}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <meshPhysicalMaterial
          color="#eef0f5"
          metalness={1}
          roughness={0.075}
          clearcoat={1}
          clearcoatRoughness={0.025}
          envMapIntensity={2.2}
          reflectivity={1}
        />
      </mesh>
    </>
  );
}

export default function ChromeSphere() {
  return (
    <div className="chrome-sphere-wrap">
      <Canvas
        camera={{ position: [0, 0, 3.5], fov: 40 }}
        dpr={[1, 2]}
        gl={{
          alpha: true,
          antialias: true,
        }}
      >
        <Sphere />
      </Canvas>
    </div>
  );
}
