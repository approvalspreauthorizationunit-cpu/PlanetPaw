import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Globe() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // SCENE SETUP
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
    camera.position.set(0, 0.5, 6); // Pull back further so Earth and Moon fit nicely

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    const setSize = () => {
      const container = mountRef.current;
      if (container) {
        const width = container.clientWidth;
        const height = container.clientHeight;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      }
    };
    
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setClearColor(0x000000, 0); // Transparent background
    
    setSize();
    mountRef.current.appendChild(renderer.domElement);

    // TEXTURES
    const textureLoader = new THREE.TextureLoader();
    textureLoader.setCrossOrigin('anonymous');
    const texturesToDispose: THREE.Texture[] = [];
    
    const loadTexture = (url: string) => {
      const tex = textureLoader.load(url);
      texturesToDispose.push(tex);
      return tex;
    };

    // Using reliable three.js examples textures via jsdelivr CDN to avoid CORS/black texture issues
    const baseRawUrl = 'https://cdn.jsdelivr.net/npm/three-globe/example/img';
    // Fallback on jsdelivr for mrdoob/three.js textures if we want them specifically, but three-globe has very high-res reliable images.
    // Let's use three.js planet textures via jsdelivr:
    const threejsUrl = 'https://cdn.jsdelivr.net/gh/mrdoob/three.js@master/examples/textures/planets';
    
    // Base textures
    const earthMap = loadTexture(`${threejsUrl}/earth_atmos_2048.jpg`);
    const earthSpecular = loadTexture(`${threejsUrl}/earth_specular_2048.jpg`);
    const earthNormal = loadTexture(`${threejsUrl}/earth_normal_2048.jpg`);
    const cloudMap = loadTexture(`${threejsUrl}/earth_clouds_1024.png`);
    const moonMap = loadTexture(`${threejsUrl}/moon_1024.jpg`);

    // --- EARTH ---
    const earthGroup = new THREE.Group();
    earthGroup.rotation.z = 0.41; // 23.5 degrees axial tilt
    scene.add(earthGroup);

    const earthGeom = new THREE.SphereGeometry(1, 64, 64);
    const earthMat = new THREE.MeshPhongMaterial({
      color: 0xffffff,
      map: earthMap,
      specularMap: earthSpecular,
      normalMap: earthNormal,
      specular: new THREE.Color(0x333333),
      shininess: 25,
    });
    const earthMesh = new THREE.Mesh(earthGeom, earthMat);
    earthGroup.add(earthMesh);

    // EARTH CLOUDS
    const cloudGeom = new THREE.SphereGeometry(1.02, 64, 64);
    const cloudMat = new THREE.MeshPhongMaterial({
      map: cloudMap,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const cloudMesh = new THREE.Mesh(cloudGeom, cloudMat);
    earthGroup.add(cloudMesh);

    // --- MOON ---
    const moonPivot = new THREE.Group();
    moonPivot.rotation.z = 0.1; // Slight orbit tilt
    scene.add(moonPivot);
    
    const moonGeom = new THREE.SphereGeometry(0.2, 32, 32);
    const moonMat = new THREE.MeshPhongMaterial({
      color: 0x888888,
      map: moonMap,
      shininess: 5,
    });
    const moonMesh = new THREE.Mesh(moonGeom, moonMat);
    moonMesh.position.set(1.8, 0, 0); // Distance from Earth
    moonPivot.add(moonMesh);

    // --- SUN ---
    const sunPivot = new THREE.Group();
    scene.add(sunPivot);
    
    const sunGeom = new THREE.SphereGeometry(0.5, 32, 32);
    const sunMat = new THREE.MeshBasicMaterial({
      color: 0xfff0c2,
    });
    const sunMesh = new THREE.Mesh(sunGeom, sunMat);
    sunMesh.position.set(4, 0, 0); // Distance from Earth
    sunPivot.add(sunMesh);

    // Sunlight emitting from Sun
    const pointLight = new THREE.PointLight(0xffffff, 2, 100);
    sunMesh.add(pointLight);

    // Sun Glow effect
    const sunGlowGeom1 = new THREE.SphereGeometry(0.7, 32, 32);
    const sunGlowMat1 = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.4,
      blending: THREE.AdditiveBlending
    });
    const sunGlowMesh1 = new THREE.Mesh(sunGlowGeom1, sunGlowMat1);
    sunMesh.add(sunGlowMesh1);
    
    const sunGlowGeom2 = new THREE.SphereGeometry(1.2, 32, 32);
    const sunGlowMat2 = new THREE.MeshBasicMaterial({
      color: 0xffaa00,
      transparent: true,
      opacity: 0.15,
      blending: THREE.AdditiveBlending
    });
    const sunGlowMesh2 = new THREE.Mesh(sunGlowGeom2, sunGlowMat2);
    sunMesh.add(sunGlowMesh2);

    // Fill Lighting (to soften shadows as it's against a light webpage)
    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.3);
    scene.add(hemiLight);

    // Starting positions
    sunPivot.rotation.y = Math.PI / 4; // Start Sun off at an angle
    moonPivot.rotation.y = Math.PI / 2; // Start Moon on the side

    // ANIMATION LOOP
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      
      // Earth rotation
      earthMesh.rotation.y += 0.0015;
      cloudMesh.rotation.y += 0.0018; // Clouds drift slightly faster
      
      // Moon orbit & rotation
      moonPivot.rotation.y += 0.006; 
      moonMesh.rotation.y += 0.002;
      
      // Sun orbit (simulating Earth orbiting Sun geocentrically)
      sunPivot.rotation.y -= 0.0015;

      // Sun pulsing glow
      const time = Date.now() * 0.001;
      sunGlowMesh1.scale.setScalar(1 + Math.sin(time * 2) * 0.03);

      renderer.render(scene, camera);
    };
    animate();

    // RESIZE OBSERVER
    const observer = new ResizeObserver(() => setSize());
    observer.observe(mountRef.current);

    // CLEANUP
    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      renderer.dispose();
      earthGeom.dispose();
      earthMat.dispose();
      cloudGeom.dispose();
      cloudMat.dispose();
      moonGeom.dispose();
      moonMat.dispose();
      sunGeom.dispose();
      sunMat.dispose();
      sunGlowGeom1.dispose();
      sunGlowMat1.dispose();
      sunGlowGeom2.dispose();
      sunGlowMat2.dispose();
      
      texturesToDispose.forEach(tex => tex.dispose());
    };
  }, []);

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden">
      <div ref={mountRef} className="w-full h-full relative z-0 pointer-events-none" />
    </div>
  );
}
