import { useEffect, useRef } from "react";
import * as THREE from "three";

type Props = { size?: number; compact?: boolean };

export default function Brand3D({ size = 46, compact = false }: Props) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    node.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.z = 4.8;
    scene.add(new THREE.AmbientLight(0xffffff, 1.8));
    const key = new THREE.PointLight(0xffd28a, 26, 10);
    key.position.set(2, 2, 3); scene.add(key);
    const fill = new THREE.PointLight(0x54c9ad, 18, 10);
    fill.position.set(-2, -1, 2); scene.add(fill);
    const group = new THREE.Group(); scene.add(group);
    const gem = new THREE.Mesh(new THREE.OctahedronGeometry(1.05, 0), new THREE.MeshPhysicalMaterial({ color: 0x173e58, metalness: .72, roughness: .19, clearcoat: 1, emissive: 0x0c6b61, emissiveIntensity: .32 }));
    group.add(gem);
    const wire = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.OctahedronGeometry(1.07, 0)), new THREE.LineBasicMaterial({ color: 0xffd28a }));
    group.add(wire);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.34, .035, 8, 72), new THREE.MeshStandardMaterial({ color: 0x54c9ad, metalness: .65, roughness: .24 }));
    ring.rotation.x = .85; ring.rotation.y = .25; group.add(ring);
    const clock = new THREE.Clock();
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      group.rotation.y = t * .42;
      group.rotation.x = Math.sin(t * .55) * .13;
      ring.rotation.z = t * .25;
      renderer.render(scene, camera);
    };
    animate();
    return () => { cancelAnimationFrame(frame); renderer.dispose(); gem.geometry.dispose(); (gem.material as THREE.Material).dispose(); wire.geometry.dispose(); (wire.material as THREE.Material).dispose(); ring.geometry.dispose(); (ring.material as THREE.Material).dispose(); if (node.contains(renderer.domElement)) node.removeChild(renderer.domElement); };
  }, [size]);
  return <span ref={host} className={compact ? "brand3d brand3d-compact" : "brand3d"} style={{ width: size, height: size }} aria-label="NEXORA three-dimensional brand emblem" />;
}