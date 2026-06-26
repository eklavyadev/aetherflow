import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const GRID_WIDTH = 25;
const GRID_HEIGHT = 20;
const SPACING = 0.8;

export default function ThreeGrid() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const spheresRef = useRef<THREE.Mesh[]>([]);
  const animationRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!containerRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 30;
    camera.position.y = 10;
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    renderer.setSize(
      containerRef.current.clientWidth, 
      containerRef.current.clientHeight
    );
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xFF9932, 1, 100);
    pointLight.position.set(10, 10, 10);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0xD9E8E2, 0.5, 100);
    pointLight2.position.set(-10, -10, 10);
    scene.add(pointLight2);

    // Create grid of spheres
    const spheres: THREE.Mesh[] = [];
    const geometry = new THREE.SphereGeometry(0.15, 16, 16);
    
    // Create material with gradient-like appearance
    const material = new THREE.MeshPhongMaterial({
      color: 0x6B8E7E,
      shininess: 100,
      transparent: true,
      opacity: 0.6
    });

    const hoverMaterial = new THREE.MeshPhongMaterial({
      color: 0xFF9932,
      shininess: 100,
      transparent: true,
      opacity: 1
    });

    const offsetX = (GRID_WIDTH * SPACING) / 2;
    const offsetY = (GRID_HEIGHT * SPACING) / 2;

    for (let i = 0; i < GRID_WIDTH; i++) {
      for (let j = 0; j < GRID_HEIGHT; j++) {
        const sphere = new THREE.Mesh(geometry, material.clone());
        sphere.position.x = (i * SPACING) - offsetX;
        sphere.position.y = (j * SPACING) - offsetY;
        sphere.position.z = 0;
        
        // Store original position and animation data
        sphere.userData = {
          originalY: sphere.position.y,
          originalScale: sphere.scale.clone(),
          targetY: sphere.position.y,
          targetScale: sphere.scale.clone(),
          velocity: 0,
          index: { i, j }
        };
        
        scene.add(sphere);
        spheres.push(sphere);
      }
    }

    spheresRef.current = spheres;

    // Mouse interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    const handleMouseMove = (event: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      
      mouseRef.current = { x: mouse.x, y: mouse.y };
    };

    const handleClick = (event: MouseEvent) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
      
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(spheres);
      
      if (intersects.length > 0) {
        const clickedSphere = intersects[0].object as THREE.Mesh;
        const { i, j } = clickedSphere.userData.index;
        
        // Trigger ripple effect from clicked sphere
        spheres.forEach((sphere) => {
          const sphereData = sphere.userData;
          const distance = Math.sqrt(
            Math.pow(sphereData.index.i - i, 2) + 
            Math.pow(sphereData.index.j - j, 2)
          );
          
          const delay = distance * 50;
          setTimeout(() => {
            sphereData.targetY = sphereData.originalY + 2;
            sphereData.targetScale.set(1.5, 1.5, 1.5);
            sphere.material = hoverMaterial.clone();
            
            setTimeout(() => {
              sphereData.targetY = sphereData.originalY;
              sphereData.targetScale.set(1, 1, 1);
              sphere.material = material.clone();
            }, 300);
          }, delay);
        });
      }
    };

    containerRef.current.addEventListener('mousemove', handleMouseMove);
    containerRef.current.addEventListener('click', handleClick);

    // Animation loop
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);

      // Animate spheres
      spheres.forEach((sphere) => {
        const data = sphere.userData;
        
        // Smooth interpolation to target
        sphere.position.y += (data.targetY - sphere.position.y) * 0.1;
        sphere.scale.lerp(data.targetScale, 0.1);
        
        // Subtle idle animation
        const time = Date.now() * 0.001;
        sphere.position.z = Math.sin(time + data.index.i * 0.5 + data.index.j * 0.3) * 0.3;
      });

      // Gentle camera rotation
      camera.position.x = Math.sin(Date.now() * 0.0001) * 2;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current || !camera || !renderer) return;
      
      camera.aspect = containerRef.current.clientWidth / containerRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(
        containerRef.current.clientWidth,
        containerRef.current.clientHeight
      );
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      if (containerRef.current) {
        containerRef.current.removeEventListener('mousemove', handleMouseMove);
        containerRef.current.removeEventListener('click', handleClick);
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      spheres.forEach((sphere) => {
        scene.remove(sphere);
        sphere.geometry.dispose();
        if (sphere.material instanceof THREE.Material) {
          sphere.material.dispose();
        }
      });
      renderer.dispose();
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-full cursor-crosshair"
      style={{ minHeight: '400px' }}
    />
  );
}
