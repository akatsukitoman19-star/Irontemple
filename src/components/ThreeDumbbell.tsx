import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Move3d, RotateCw, Settings, RefreshCw } from "lucide-react";

export default function ThreeDumbbell() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rpm, setRpm] = useState(4.5);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;

    // Get initial width & height
    let width = container.clientWidth;
    let height = container.clientHeight || 350;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 4. Lights
    // Ambient backlighting (subtle red theme)
    const ambientLight = new THREE.AmbientLight(0x110202, 1.5);
    scene.add(ambientLight);

    // Dynamic directional metallic highlight
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 4.0);
    dirLight1.position.set(5, 5, 4);
    scene.add(dirLight1);

    // Cyberpunk Red glowing accent light
    const redLight = new THREE.PointLight(0xef4444, 5, 10);
    redLight.position.set(-2, 0, 2);
    scene.add(redLight);

    const blueLight = new THREE.PointLight(0xb91c1c, 4, 10);
    blueLight.position.set(2, -1, -2);
    scene.add(blueLight);

    // 5. Materials
    // Shiny chrome handle
    const handleMaterial = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness: 0.95,
      roughness: 0.1,
      bumpScale: 0.05,
    });

    // Dark titanium plates with subtle red metallic reflections
    const plateMaterial = new THREE.MeshStandardMaterial({
      color: 0x151516,
      metalness: 0.85,
      roughness: 0.25,
    });

    // Red cyber accents / safety nuts
    const nutMaterial = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      metalness: 0.9,
      roughness: 0.15,
      emissive: 0xef4444,
      emissiveIntensity: 0.3,
    });

    // 6. Creating the Dumbbell Group
    const dumbbell = new THREE.Group();

    // Handle (Cylinder oriented horizontally initially along X axis)
    const handleGeometry = new THREE.CylinderGeometry(0.09, 0.09, 2.6, 24);
    // Rotate to make cylinder lie on X axis instead of Y
    handleGeometry.rotateZ(Math.PI / 2);
    const handleMesh = new THREE.Mesh(handleGeometry, handleMaterial);
    dumbbell.add(handleMesh);

    // Creating Plates on Left and Right sides
    const leftPlatesGroup = new THREE.Group();
    leftPlatesGroup.position.x = -0.7;
    const rightPlatesGroup = new THREE.Group();
    rightPlatesGroup.position.x = 0.7;

    // Configuration of standard Plates: [Radius, Thickness, OffsetX]
    const plateConfig = [
      { radius: 0.55, thickness: 0.12, offset: 0.0 },
      { radius: 0.5, thickness: 0.12, offset: 0.14 },
      { radius: 0.42, thickness: 0.10, offset: 0.26 },
    ];

    plateConfig.forEach((cfg) => {
      // Create geometries
      const plateGeom = new THREE.CylinderGeometry(cfg.radius, cfg.radius, cfg.thickness, 40);
      plateGeom.rotateZ(Math.PI / 2);

      // Left Plate
      const leftPlate = new THREE.Mesh(plateGeom, plateMaterial);
      leftPlate.position.x = -cfg.offset;
      leftPlatesGroup.add(leftPlate);

      // Right Plate
      const rightPlate = new THREE.Mesh(plateGeom, plateMaterial);
      rightPlate.position.x = cfg.offset;
      rightPlatesGroup.add(rightPlate);
    });

    // Outer cyber nuts to secure plates
    const nutGeomLeft = new THREE.CylinderGeometry(0.14, 0.14, 0.15, 6);
    nutGeomLeft.rotateZ(Math.PI / 2);
    const leftNut = new THREE.Mesh(nutGeomLeft, nutMaterial);
    leftNut.position.x = -0.42;
    leftPlatesGroup.add(leftNut);

    const nutGeomRight = new THREE.CylinderGeometry(0.14, 0.14, 0.15, 6);
    nutGeomRight.rotateZ(Math.PI / 2);
    const rightNut = new THREE.Mesh(nutGeomRight, nutMaterial);
    rightNut.position.x = 0.42;
    rightPlatesGroup.add(rightNut);

    // Inner collar rings on both sides to anchor the handle
    const collarGeom = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 24);
    collarGeom.rotateZ(Math.PI / 2);
    
    const leftCollar = new THREE.Mesh(collarGeom, handleMaterial);
    leftCollar.position.x = 0.1;
    leftPlatesGroup.add(leftCollar);

    const rightCollar = new THREE.Mesh(collarGeom, handleMaterial);
    rightCollar.position.x = -0.1;
    rightPlatesGroup.add(rightCollar);

    // Add plates groups to the dumbbell
    dumbbell.add(leftPlatesGroup);
    dumbbell.add(rightPlatesGroup);

    // Rotate the entire dumbbell slightly to show depth details at start
    dumbbell.rotation.set(0.35, 0.4, 0.1);
    scene.add(dumbbell);

    // 7. Interactive Controls (Mouse/Touch Dragging)
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handleStart = (clientX: number, clientY: number) => {
      isDragging = true;
      setIsInteracting(true);
      previousMousePosition = { x: clientX, y: clientY };
    };

    const handleMove = (clientX: number, clientY: number) => {
      if (!isDragging) return;

      const deltaMove = {
        x: clientX - previousMousePosition.x,
        y: clientY - previousMousePosition.y,
      };

      dumbbell.rotation.y += deltaMove.x * 0.01;
      dumbbell.rotation.x += deltaMove.y * 0.01;

      previousMousePosition = { x: clientX, y: clientY };
    };

    const handleEnd = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    // Event listeners
    const onMouseDown = (e: MouseEvent) => handleStart(e.clientX, e.clientY);
    const onMouseMove = (e: MouseEvent) => handleMove(e.clientX, e.clientY);
    const onMouseUp = () => handleEnd();

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches[0]) {
        handleStart(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchEnd = () => handleEnd();

    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    canvas.addEventListener("touchstart", onTouchStart);
    canvas.addEventListener("touchmove", onTouchMove, { passive: true });
    canvas.addEventListener("touchend", onTouchEnd);

    // 8. Animation Loop
    let animationFrameId: number;
    let lastTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const currentTime = performance.now();
      const deltaTime = (currentTime - lastTime) / 1000;
      lastTime = currentTime;

      // Auto-rotation when NOT interacting
      if (!isDragging) {
        dumbbell.rotation.y += deltaTime * (rpm * 0.1);
        dumbbell.rotation.z += deltaTime * (rpm * 0.04);
        dumbbell.rotation.x += deltaTime * (rpm * 0.02);
      }

      renderer.render(scene, camera);
    };

    animate();

    // 9. Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        width = entry.contentRect.width;
        height = entry.contentRect.height || 350;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
      }
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);

      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);

      renderer.dispose();
      scene.clear();
    };
  }, [rpm]);

  return (
    <div
      ref={containerRef}
      className="glass-panel w-full md:max-w-md h-[340px] md:h-[400px] rounded-2xl border border-red-500/10 relative overflow-hidden flex flex-col justify-between shadow-[0_0_30px_rgba(239,68,68,0.08)] hover:border-red-500/30 transition-all duration-500"
    >
      {/* Laser line overlay at the top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/40 to-transparent" />

      {/* High-tech scanner lines */}
      <div className="absolute inset-0 pointer-events-none bg-radial-epicenter z-0" />
      <div className="absolute inset-0 pointer-events-none bg-[#030303]-grid z-0 opacity-15" />

      {/* Scanner header details */}
      <div className="relative z-10 p-5 flex items-center justify-between border-b border-red-500/5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          <span className="font-cyber text-[10px] uppercase font-bold tracking-[0.2em] text-red-500">
            HOLOGRAPHIC // RIG-V.26
          </span>
        </div>
        <div className="flex gap-3">
          <button
            title="Slower speed"
            onClick={() => setRpm((prev) => Math.max(0.2, prev - 1))}
            className="p-1.5 rounded bg-red-950/10 hover:bg-red-950/40 border border-red-500/15 text-neutral-400 hover:text-red-500 transition-all duration-300"
          >
            <RefreshCw className="h-3.5 w-3.5" />
          </button>
          <button
            title="Accelerate velocity"
            onClick={() => setRpm((prev) => Math.min(20, prev + 1))}
            className="p-1.5 rounded bg-red-950/10 hover:bg-red-950/40 border border-red-500/15 text-neutral-400 hover:text-red-500 transition-all duration-300"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* THREE JS CANVAS */}
      <div className="relative flex-grow flex items-center justify-center cursor-grab active:cursor-grabbing">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-10" />

        {/* Floating guidance tip */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/80 border border-red-500/20 rounded text-[9px] font-cyber tracking-widest text-[#ef4444]/60 pointer-events-none flex items-center gap-1.5 z-20">
          <Move3d className="h-3 w-3" />
          DRAG TO ROTATE MODEL
        </div>
      </div>

      {/* Cyber stats overlay footer */}
      <div className="relative z-10 p-4 border-t border-red-500/5 bg-[#080303]/40 flex items-center justify-between font-cyber text-[9px] text-neutral-500 uppercase tracking-widest">
        <div className="flex items-center gap-1.5">
          <Settings className="h-3.5 w-3.5 text-red-500/60 animate-spin" />
          <span>VELOCITY: {rpm.toFixed(1)} RPM</span>
        </div>
        <div className="text-right">
          <span>MASS LOAD: 100%</span>
        </div>
      </div>
    </div>
  );
}
