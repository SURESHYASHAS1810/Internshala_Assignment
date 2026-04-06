import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

const Canvas3D = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const particlesRef = useRef([]);
  const cubesRef = useRef([]);

  useEffect(() => {
    if (!containerRef.current) return;

    // ==================== SCENE SETUP ====================
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Beautiful gradient background
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');
    
    const gradient = ctx.createLinearGradient(0, 0, 256, 256);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(0.5, '#16213e');
    gradient.addColorStop(1, '#0f3460');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);

    const texture = new THREE.CanvasTexture(canvas);
    scene.background = texture;

    // ==================== CAMERA ====================
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 50;
    cameraRef.current = camera;

    // ==================== RENDERER ====================
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      precision: 'highp'
    });
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowShadowMap;
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // ==================== LIGHTING ====================
    // Main light
    const mainLight = new THREE.PointLight('#6366f1', 2, 100);
    mainLight.position.set(20, 30, 20);
    mainLight.castShadow = true;
    mainLight.shadow.mapSize.width = 2048;
    mainLight.shadow.mapSize.height = 2048;
    scene.add(mainLight);

    // Secondary light
    const secondaryLight = new THREE.PointLight('#8b5cf6', 1.5, 80);
    secondaryLight.position.set(-20, 20, -30);
    scene.add(secondaryLight);

    // Ambient light
    const ambientLight = new THREE.AmbientLight('#ffffff', 0.4);
    scene.add(ambientLight);

    // ==================== CREATE 3D CUBES ====================
    const createCube = (x, y, z, size, color, delay) => {
      const geometry = new THREE.BoxGeometry(size, size, size);
      const material = new THREE.MeshStandardMaterial({
        color: color,
        metalness: 0.6,
        roughness: 0.2,
        emissive: color,
        emissiveIntensity: 0.3,
      });
      
      const cube = new THREE.Mesh(geometry, material);
      cube.position.set(x, y, z);
      cube.castShadow = true;
      cube.receiveShadow = true;
      
      // Rotation animation
      gsap.to(cube.rotation, {
        x: Math.PI * 2,
        y: Math.PI * 2,
        z: Math.PI * 2,
        duration: 8 + Math.random() * 4,
        delay: delay,
        repeat: -1,
        ease: 'none',
      });

      // Floating animation
      gsap.to(cube.position, {
        y: y + 3,
        duration: 3,
        delay: delay,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      scene.add(cube);
      cubesRef.current.push(cube);
      return cube;
    };

    // Create cube grid
    const cubePositions = [
      { x: -15, y: 10, z: -20, color: '#6366f1' },
      { x: 0, y: 15, z: -15, color: '#8b5cf6' },
      { x: 15, y: 10, z: -20, color: '#10b981' },
      { x: -10, y: -5, z: -25, color: '#f59e0b' },
      { x: 10, y: -5, z: -25, color: '#ef4444' },
      { x: 0, y: -15, z: -30, color: '#06b6d4' },
    ];

    cubePositions.forEach((pos, i) => {
      createCube(pos.x, pos.y, pos.z, 3, pos.color, i * 0.2);
    });

    // ==================== CREATE PARTICLES ====================
    const particleGeometry = new THREE.BufferGeometry();
    const particleCount = 200;
    const positionArray = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      positionArray[i] = (Math.random() - 0.5) * 100;
      positionArray[i + 1] = (Math.random() - 0.5) * 100;
      positionArray[i + 2] = (Math.random() - 0.5) * 100;
    }

    particleGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(positionArray, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.5,
      color: '#6366f1',
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);
    particlesRef.current.push(particles);

    // ==================== ANIMATION LOOP ====================
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);

      // Rotate particles
      particles.rotation.x += 0.0001;
      particles.rotation.y += 0.0002;

      // Camera movement
      camera.position.x = Math.sin(Date.now() * 0.0002) * 5;
      camera.position.y = Math.cos(Date.now() * 0.0001) * 5;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // ==================== HANDLE RESIZE ====================
    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;

      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // ==================== MOUSE INTERACTION ====================
    const mouse = { x: 0, y: 0 };
    const handleMouseMove = (e) => {
      mouse.x = (e.clientX / width) * 2 - 1;
      mouse.y = -(e.clientY / height) * 2 + 1;

      // Rotate cubes towards mouse
      cubesRef.current.forEach((cube) => {
        gsap.to(cube.rotation, {
          x: mouse.y * 0.5,
          y: mouse.x * 0.5,
          duration: 0.5,
        });
      });
    };

    containerRef.current.addEventListener('mousemove', handleMouseMove);

    // ==================== CLEANUP ====================
    return () => {
      window.removeEventListener('resize', handleResize);
      containerRef.current?.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
      renderer.dispose();
      containerRef.current?.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      style={{
        width: '100%',
        height: '100%',
        position: 'absolute',
        top: 0,
        left: 0,
      }}
    />
  );
};

export default Canvas3D;
