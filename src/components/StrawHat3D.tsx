import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { StudioConfig } from '../types';

interface Props {
  config: StudioConfig;
  onUpdate: (patch: Partial<StudioConfig>) => void;
}

export const StrawHat3D: React.FC<Props> = ({ config, onUpdate }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;
    const width = 440;
    const height = 440;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 1.4, 5.2 / Math.max(0.4, config.strawHatZoom));
    camera.lookAt(0, 0.25, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    el.innerHTML = '';
    el.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    const dir = new THREE.DirectionalLight(0xfff6dd, 0.95);
    dir.position.set(4, 7, 5);
    scene.add(dir);

    const group = new THREE.Group();
    scene.add(group);

    const strawMat = new THREE.MeshToonMaterial({ color: 0xf6c945 });
    const outlineMat = new THREE.MeshBasicMaterial({ color: 0x16120c, side: THREE.BackSide });
    const h = config.strawHatCrownHeight;
    const pts = [
      new THREE.Vector2(1.06, 0), new THREE.Vector2(1.02, 0.4 * h),
      new THREE.Vector2(0.85, 0.9 * h), new THREE.Vector2(0.42, 1.24 * h), new THREE.Vector2(0, 1.3 * h)
    ];
    const crownGeo = new THREE.LatheGeometry(pts, 48);
    group.add(new THREE.Mesh(crownGeo, strawMat));
    const out = new THREE.Mesh(crownGeo, outlineMat);
    const s = 1 + config.strawHatOutlineWeight * 0.012;
    out.scale.set(s, s, s);
    group.add(out);

    const ribbonGeo = new THREE.CylinderGeometry(1.045, 1.075, 0.34, 48, 1, true);
    const ribbon = new THREE.Mesh(ribbonGeo, new THREE.MeshToonMaterial({ color: config.strawHatRibbonColor }));
    ribbon.position.y = 0.17;
    group.add(ribbon);

    const brimGeo = new THREE.RingGeometry(1.02, 1.02 + 1.08 * config.strawHatBrimSize, 64);
    brimGeo.rotateX(-Math.PI / 2);
    group.add(new THREE.Mesh(brimGeo, new THREE.MeshToonMaterial({ color: 0xf6c945, side: THREE.DoubleSide })));

    group.position.y = -0.35;
    let raf = 0;
    const tick = () => {
      raf = requestAnimationFrame(tick);
      if (config.strawHatAutoSpin) group.rotation.y += 0.01 * config.strawHatSpinSpeed;
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(raf);
      renderer.dispose();
    };
  }, [config.strawHatZoom, config.strawHatOutlineWeight, config.strawHatBrimSize, config.strawHatCrownHeight, config.strawHatRibbonColor, config.strawHatAutoSpin, config.strawHatSpinSpeed, onUpdate]);

  const bg = config.strawHatBgMode === 'green' ? '#00ff00' : config.strawHatBgMode === 'dark' ? '#0b0b12' : config.strawHatBgMode === 'sky' ? '#38bdf8' : 'transparent';
  return <div ref={mountRef} className="w-[440px] h-[440px] rounded-2xl overflow-hidden" style={{ background: bg }} />;
};
