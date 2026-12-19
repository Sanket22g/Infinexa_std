import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

/**
 * Clean Three.js 3D Robot Mascot with Smooth Scroll Camera Departure
 * Keeps the background crisp and free of extra ships/planets/clutter.
 */
const Scene3DFly = ({ motionPaused }) => {
  const mountRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const pausedRef = useRef(motionPaused);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    pausedRef.current = motionPaused;
  }, [motionPaused]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      46,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );

    // Smooth camera fly-past on scroll so Hero features the 3D Mascot
    // and lower sections remain clean and distraction-free
    const cameraCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.08, 7.6),
      new THREE.Vector3(1.6, 0.45, -1.5),
      new THREE.Vector3(0.0, 0.2, -10.0),
    ]);

    const lookCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.02, 0),
      new THREE.Vector3(0.15, 0.05, -6),
      new THREE.Vector3(0.0, 0.0, -18),
    ]);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(5, 8, 8);
    scene.add(keyLight);

    const mintRim = new THREE.PointLight(0x22c55e, 2.5, 24);
    mintRim.position.set(-4, 3, 4);
    scene.add(mintRim);

    const pinkRim = new THREE.PointLight(0xec4899, 2.4, 24);
    pinkRim.position.set(4, -2, 4);
    scene.add(pinkRim);

    // Shared Materials
    const whiteGlossMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.18,
      metalness: 0.08,
    });
    const darkVisorMat = new THREE.MeshStandardMaterial({
      color: 0x090b10,
      roughness: 0.14,
      metalness: 0.72,
    });
    const magentaMat = new THREE.MeshStandardMaterial({
      color: 0xec4899,
      roughness: 0.25,
      metalness: 0.2,
      emissive: 0xec4899,
      emissiveIntensity: 0.2,
    });
    const mintGlowMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      emissive: 0x22c55e,
      emissiveIntensity: 1.6,
      roughness: 0.2,
    });
    const purpleGlassMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.45,
      roughness: 0.15,
      metalness: 0.15,
    });
    const outerDomeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.14,
      roughness: 0.08,
      metalness: 0.1,
    });

    // HERO 3D ROBOT MASCOT
    const mascotGroup = new THREE.Group();
    const isNarrow = window.innerWidth < 640;
    const baseScale = isNarrow ? 0.78 : 1.0;
    mascotGroup.scale.setScalar(baseScale);
    mascotGroup.position.set(isNarrow ? 0 : 0.2, -0.02, 0.25);
    scene.add(mascotGroup);

    const coreBody = new THREE.Mesh(new THREE.SphereGeometry(1.12, 40, 40), whiteGlossMat);
    mascotGroup.add(coreBody);

    const visorMesh = new THREE.Mesh(new THREE.SphereGeometry(0.88, 36, 36), darkVisorMat);
    visorMesh.position.set(0, 0.04, 0.54);
    visorMesh.scale.set(1.04, 0.85, 0.86);
    mascotGroup.add(visorMesh);

    const eyeGeom = new THREE.CapsuleGeometry(0.11, 0.2, 8, 16);
    const leftEye = new THREE.Mesh(eyeGeom, mintGlowMat);
    leftEye.position.set(-0.27, 0.12, 1.28);
    mascotGroup.add(leftEye);

    const rightEye = new THREE.Mesh(eyeGeom, mintGlowMat);
    rightEye.position.set(0.27, 0.12, 1.28);
    mascotGroup.add(rightEye);

    const smileMesh = new THREE.Mesh(
      new THREE.TorusGeometry(0.16, 0.025, 10, 24, Math.PI * 0.78),
      mintGlowMat
    );
    smileMesh.position.set(0, -0.14, 1.26);
    smileMesh.rotation.z = Math.PI + Math.PI * 0.11;
    mascotGroup.add(smileMesh);

    const glassDome = new THREE.Mesh(new THREE.SphereGeometry(1.3, 36, 36), outerDomeMat);
    mascotGroup.add(glassDome);

    const topRing = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.055, 16, 32), magentaMat);
    topRing.position.set(0, 1.18, 0);
    topRing.rotation.x = Math.PI / 2;
    mascotGroup.add(topRing);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 16), darkVisorMat);
    stem.position.set(0, 1.38, 0);
    mascotGroup.add(stem);

    const antennaOrb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 24), purpleGlassMat);
    antennaOrb.position.set(0, 1.64, 0);
    mascotGroup.add(antennaOrb);

    const baseCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.52, 0.22, 32), magentaMat);
    baseCollar.position.set(0, -1.12, 0);
    mascotGroup.add(baseCollar);

    const thrusterGlow = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.042, 12, 32), mintGlowMat);
    thrusterGlow.position.set(0, -1.25, 0);
    thrusterGlow.rotation.x = Math.PI / 2;
    mascotGroup.add(thrusterGlow);

    const leftSideRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.038, 12, 28), mintGlowMat);
    leftSideRing.position.set(-1.14, 0, 0);
    leftSideRing.rotation.y = Math.PI / 2;
    mascotGroup.add(leftSideRing);

    const rightSideRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.038, 12, 28), mintGlowMat);
    rightSideRing.position.set(1.14, 0, 0);
    rightSideRing.rotation.y = Math.PI / 2;
    mascotGroup.add(rightSideRing);

    const buildArm = (side) => {
      const arm = new THREE.Group();
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), darkVisorMat);
      const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.15, 0.34, 8, 16), whiteGlossMat);
      upper.position.set(side * 0.26, -0.08, 0.14);
      upper.rotation.z = side * -0.55;

      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.038, 12, 24), magentaMat);
      cuff.position.set(side * 0.44, -0.15, 0.26);
      cuff.rotation.y = Math.PI / 2;

      const hand = new THREE.Mesh(new THREE.SphereGeometry(0.18, 20, 20), darkVisorMat);
      hand.position.set(side * 0.54, -0.08, 0.36);

      arm.add(shoulder, upper, cuff, hand);
      arm.position.set(side * 1.18, -0.08, 0.08);
      return arm;
    };

    const leftArm = buildArm(-1);
    const rightArm = buildArm(1);
    rightArm.rotation.z = 0.42;
    mascotGroup.add(leftArm, rightArm);

    let targetScroll = 0;
    let currentScroll = 0;
    let mouseX = 0;
    let mouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const updateScrollTarget = () => {
      const hero = document.getElementById('home');
      const range = hero ? Math.max(400, hero.offsetHeight * 0.9) : 700;
      targetScroll = Math.min(1, Math.max(0, window.scrollY / range));
    };

    const handlePointerMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let happyTimer = 0;

    const handleClick = (e) => {
      if (targetScroll > 0.65) return;
      const target = e.target;
      if (target && (target.closest('button') || target.closest('a') || target.closest('input') || target.closest('textarea'))) {
        return;
      }
      pointerNdc.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerNdc.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(mascotGroup.children, true);
      if (hits.length > 0) {
        happyTimer = 1.6;
      }
    };

    const handleResize = () => {
      const narrow = window.innerWidth < 640;
      const s = narrow ? 0.78 : 1.0;
      mascotGroup.scale.setScalar(s);
      mascotGroup.position.x = narrow ? 0 : 0.2;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    updateScrollTarget();
    window.addEventListener('scroll', updateScrollTarget, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('click', handleClick);
    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const isStatic = prefersReduced || pausedRef.current;

      currentScroll += (targetScroll - currentScroll) * (isStatic ? 0.25 : 0.09);
      currentMouseX += (mouseX - currentMouseX) * 0.06;
      currentMouseY += (mouseY - currentMouseY) * 0.06;

      const camPos = cameraCurve.getPoint(currentScroll);
      const lookPos = lookCurve.getPoint(currentScroll);

      const parallaxScale = isStatic ? 0 : 0.35;
      camera.position.set(
        camPos.x + currentMouseX * parallaxScale,
        camPos.y - currentMouseY * parallaxScale * 0.55,
        camPos.z
      );
      camera.lookAt(lookPos);

      if (happyTimer > 0) {
        happyTimer = Math.max(0, happyTimer - dt);
        const progress = 1 - happyTimer / 1.6;
        const hop = Math.abs(Math.sin(progress * Math.PI * 3)) * 0.42;
        const pulse = 1 + Math.sin(progress * Math.PI) * 0.1;
        const s = (window.innerWidth < 640 ? 0.78 : 1.0) * pulse;

        mascotGroup.scale.setScalar(s);
        mascotGroup.position.y = -0.02 + hop;
        mascotGroup.rotation.y = currentMouseX * 0.25 + Math.sin(progress * Math.PI * 4) * 0.28;
        mascotGroup.rotation.x = currentMouseY * 0.1;

        // Happy raised waving arms + bright wide smile & cute squint eyes
        rightArm.rotation.z = 0.95 + Math.sin(elapsed * 18) * 0.28;
        leftArm.rotation.z = -0.85 - Math.sin(elapsed * 18) * 0.28;
        leftEye.scale.set(1.2, 0.58, 1);
        rightEye.scale.set(1.2, 0.58, 1);
        smileMesh.scale.set(1.38, 1.32, 1);
        mintGlowMat.emissiveIntensity = 2.6;
      } else {
        const s = window.innerWidth < 640 ? 0.78 : 1.0;
        mascotGroup.scale.setScalar(s);
        leftEye.scale.set(1, 1, 1);
        rightEye.scale.set(1, 1, 1);
        smileMesh.scale.set(1, 1, 1);
        mintGlowMat.emissiveIntensity = 1.6;

        if (!isStatic) {
          mascotGroup.position.y = -0.02 + Math.sin(elapsed * 1.9) * 0.12;
          mascotGroup.rotation.y = currentMouseX * 0.3 + Math.sin(elapsed * 0.8) * 0.06;
          mascotGroup.rotation.x = currentMouseY * 0.14;
          rightArm.rotation.z = 0.42 + Math.sin(elapsed * 2.3) * 0.11;
          leftArm.rotation.z = -0.1 + Math.cos(elapsed * 2.0) * 0.08;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScrollTarget);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('click', handleClick);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-10 pointer-events-none"
    />
  );
};

export default Scene3DFly;
