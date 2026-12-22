import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export function HeroScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglReady(false);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.6, 10.5);

    // Lighting — GraceTech Cobalt Blue + Industrial Yellow rim light + crisp front fill
    const ambient = new THREE.AmbientLight(0xc7dcff, 1.15);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(6, 9, 9);
    scene.add(keyLight);

    const frontFill = new THREE.DirectionalLight(0xdbeafe, 1.4);
    frontFill.position.set(-2, 1, 10);
    scene.add(frontFill);

    const blueRim = new THREE.PointLight(0x3b82f6, 22, 30);
    blueRim.position.set(-5, 3, 5);
    scene.add(blueRim);

    const yellowAccent = new THREE.PointLight(0xfacc15, 18, 28);
    yellowAccent.position.set(6, -1.5, 4);
    scene.add(yellowAccent);

    // Shared materials
    const blueMetal = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      metalness: 0.72,
      roughness: 0.25,
    });
    const darkSteel = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.82,
      roughness: 0.3,
    });
    const brushedSilver = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.88,
      roughness: 0.22,
    });
    const safetyYellow = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      metalness: 0.22,
      roughness: 0.26,
      emissive: 0x854d0e,
      emissiveIntensity: 0.18,
    });
    const wireBlue = new THREE.MeshBasicMaterial({
      color: 0x3b82f6,
      wireframe: true,
      transparent: true,
      opacity: 0.32,
    });
    const glowWhite = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.2,
      roughness: 0.35,
    });

    // Root parallax group shifted slightly right on desktop so left text stays clear
    const worldGroup = new THREE.Group();
    worldGroup.position.x = window.innerWidth >= 1024 ? 2.45 : 0;
    scene.add(worldGroup);

    // 1. ARCHITECTURAL WIREFRAME TOWER CLUSTER (Dubai Building Elements)
    const towerGroup = new THREE.Group();
    const towerSpecs = [
      { x: 0.2, z: -2.4, w: 1.35, h: 5.4, d: 1.35 },
      { x: -1.45, z: -3.2, w: 1.0, h: 3.8, d: 1.0 },
      { x: 1.75, z: -3.0, w: 0.95, h: 4.3, d: 0.95 },
    ];
    towerSpecs.forEach((t, idx) => {
      const geo = new THREE.BoxGeometry(t.w, t.h, t.d, 2, 6, 2);
      const wire = new THREE.Mesh(geo, wireBlue);
      wire.position.set(t.x, t.h / 2 - 2.6, t.z);
      towerGroup.add(wire);

      const core = new THREE.Mesh(
        new THREE.BoxGeometry(t.w * 0.86, t.h * 0.96, t.d * 0.86),
        new THREE.MeshStandardMaterial({
          color: idx === 0 ? 0x0b1a3d : 0x071229,
          metalness: 0.65,
          roughness: 0.35,
          transparent: true,
          opacity: 0.68,
        })
      );
      core.position.copy(wire.position);
      towerGroup.add(core);

      // Yellow rooftop crown band
      const cap = new THREE.Mesh(
        new THREE.BoxGeometry(t.w * 1.04, 0.08, t.d * 1.04),
        idx === 0 ? safetyYellow : blueMetal
      );
      cap.position.set(t.x, t.h - 2.6, t.z);
      towerGroup.add(cap);
    });
    worldGroup.add(towerGroup);

    // 2. FLOATING HVAC / AC UNIT WITH SPINNING FAN ROTOR
    const acGroup = new THREE.Group();
    const acBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 1.55, 0.95),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.35,
        roughness: 0.28,
        emissive: 0x1e3a8a,
        emissiveIntensity: 0.14,
      })
    );
    acGroup.add(acBody);

    const acFrame = new THREE.Mesh(
      new THREE.BoxGeometry(2.34, 1.59, 0.06),
      new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.65,
        roughness: 0.32,
      })
    );
    acFrame.position.z = 0.46;
    acGroup.add(acFrame);

    // Blue brand accent stripe
    const acStripe = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.5, 0.99), blueMetal);
    acStripe.position.x = 0.86;
    acGroup.add(acStripe);

    // Yellow service indicator LED
    const acLed = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.07, 1.01), safetyYellow);
    acLed.position.set(0.86, 0.56, 0);
    acGroup.add(acLed);

    // Fan recess ring
    const fanRing = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.06, 16, 36), darkSteel);
    fanRing.position.set(-0.24, 0, 0.51);
    acGroup.add(fanRing);

    const fanBladeGroup = new THREE.Group();
    fanBladeGroup.position.set(-0.24, 0, 0.49);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.14, 16), safetyYellow);
    hub.rotation.x = Math.PI / 2;
    fanBladeGroup.add(hub);
    for (let i = 0; i < 4; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.48, 0.03), brushedSilver);
      const angle = (i * Math.PI) / 2;
      blade.position.set(Math.cos(angle) * 0.28, Math.sin(angle) * 0.28, 0);
      blade.rotation.z = angle + 0.35;
      blade.rotation.y = 0.25;
      fanBladeGroup.add(blade);
    }
    acGroup.add(fanBladeGroup);

    // Side louvers
    for (let i = 0; i < 5; i++) {
      const louver = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.1), darkSteel);
      louver.position.set(1.16, 0, -0.25 + i * 0.12);
      acGroup.add(louver);
    }

    acGroup.position.set(-0.4, 0.35, 1.2);
    acGroup.rotation.set(0.12, -0.45, 0.04);
    worldGroup.add(acGroup);

    // 3. SAFETY HELMET (Iconic Yellow Hard Hat)
    const helmetGroup = new THREE.Group();
    const domeGeo = new THREE.SphereGeometry(0.66, 28, 18, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const dome = new THREE.Mesh(domeGeo, safetyYellow);
    helmetGroup.add(dome);

    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.82, 0.07, 32), safetyYellow);
    brim.position.y = -0.06;
    brim.scale.set(1.0, 1.0, 1.16);
    helmetGroup.add(brim);

    const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.22, 0.92), safetyYellow);
    ridge.position.y = 0.56;
    helmetGroup.add(ridge);

    const visorBand = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.03, 10, 32), darkSteel);
    visorBand.rotation.x = Math.PI / 2;
    visorBand.position.y = -0.01;
    helmetGroup.add(visorBand);

    helmetGroup.position.set(1.9, 1.65, 1.85);
    helmetGroup.rotation.set(0.24, -0.5, -0.18);
    worldGroup.add(helmetGroup);

    // 4. PRECISION MACHINED GEAR (MEP / Mechanical)
    const gearGroup = new THREE.Group();
    const gearOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 0.2, 24), blueMetal);
    gearOuter.rotation.x = Math.PI / 2;
    gearGroup.add(gearOuter);
    const gearHole = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.24, 20), darkSteel);
    gearHole.rotation.x = Math.PI / 2;
    gearGroup.add(gearHole);
    for (let i = 0; i < 10; i++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.26, 0.2), brushedSilver);
      const a = (i / 10) * Math.PI * 2;
      tooth.position.set(Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0);
      tooth.rotation.z = a;
      gearGroup.add(tooth);
    }
    gearGroup.position.set(2.25, -1.05, 0.95);
    gearGroup.rotation.set(-0.2, -0.35, 0);
    worldGroup.add(gearGroup);

    // 5. STRUCTURAL STEEL I-BEAM (Steel Fabrication)
    const beamGroup = new THREE.Group();
    const web = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.38, 0.08), darkSteel);
    const topFlange = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.44), brushedSilver);
    topFlange.position.y = 0.2;
    const bottomFlange = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.08, 0.44), brushedSilver);
    bottomFlange.position.y = -0.2;
    beamGroup.add(web, topFlange, bottomFlange);
    beamGroup.position.set(-1.35, -1.55, 1.35);
    beamGroup.rotation.set(0.35, 0.4, -0.3);
    worldGroup.add(beamGroup);

    // 6. FLOATING WRENCH / TOOL SILHOUETTE
    const wrenchGroup = new THREE.Group();
    const handle = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.16, 0.09), brushedSilver);
    wrenchGroup.add(handle);
    const head1 = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.075, 12, 20, Math.PI * 1.45), brushedSilver);
    head1.position.x = 0.84;
    head1.rotation.z = 0.9;
    const head2 = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.06, 12, 20), safetyYellow);
    head2.position.x = -0.82;
    wrenchGroup.add(head1, head2);
    wrenchGroup.position.set(-1.85, 1.9, 1.2);
    wrenchGroup.rotation.set(0.2, 0.35, 0.6);
    worldGroup.add(wrenchGroup);

    // 7. ORBITAL PRECISION RING & BLUEPRINT PARTICLES
    const orbitRing = new THREE.Mesh(
      new THREE.TorusGeometry(3.25, 0.018, 12, 90),
      new THREE.MeshBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.42 })
    );
    orbitRing.rotation.set(1.2, 0.25, 0.2);
    worldGroup.add(orbitRing);

    const orbitRing2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.85, 0.012, 12, 90),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.26 })
    );
    orbitRing2.rotation.set(1.42, -0.3, -0.15);
    worldGroup.add(orbitRing2);

    const particleCount = 150;
    const posArray = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      posArray[i] = (Math.random() - 0.5) * 18;
      posArray[i + 1] = (Math.random() - 0.5) * 12;
      posArray[i + 2] = (Math.random() - 0.5) * 12;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        size: 0.055,
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.72,
      })
    );
    scene.add(particles);

    // Mouse parallax tracking
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      worldGroup.position.x = w >= 1024 ? 2.45 : 0;
    };
    window.addEventListener('resize', onResize);

    // Animation loop
    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      // Smooth camera parallax
      camera.position.x = mouse.x * 0.9;
      camera.position.y = 0.6 - mouse.y * 0.65;
      camera.lookAt(worldGroup.position.x * 0.4, 0, 0);

      // Gentle alive object motion
      fanBladeGroup.rotation.z = t * 5.2;
      acGroup.position.y = 0.35 + Math.sin(t * 1.1) * 0.14;
      acGroup.rotation.y = -0.45 + Math.sin(t * 0.6) * 0.12 + mouse.x * 0.18;

      helmetGroup.position.y = 1.65 + Math.cos(t * 1.35) * 0.16;
      helmetGroup.rotation.y = -0.5 + t * 0.25;

      gearGroup.rotation.z = t * 0.55;
      gearGroup.position.y = -1.05 + Math.sin(t * 0.9 + 1.2) * 0.12;

      beamGroup.position.y = -1.55 + Math.cos(t * 0.8 + 0.5) * 0.12;
      beamGroup.rotation.z = -0.3 + Math.sin(t * 0.5) * 0.08;

      wrenchGroup.position.y = 1.9 + Math.sin(t * 1.2 + 2.0) * 0.16;
      wrenchGroup.rotation.z = 0.6 + Math.cos(t * 0.7) * 0.12;

      towerGroup.rotation.y = mouse.x * 0.1 + Math.sin(t * 0.25) * 0.06;
      orbitRing.rotation.z = 0.2 + t * 0.08;
      orbitRing2.rotation.z = -0.15 - t * 0.06;
      particles.rotation.y = t * 0.03;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglReady) {
    return (
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(37,99,235,0.35),transparent_60%),radial-gradient(ellipse_at_85%_75%,rgba(250,204,21,0.18),transparent_45%)]" />
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
