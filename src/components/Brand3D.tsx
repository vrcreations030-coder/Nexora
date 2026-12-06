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
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(size, size, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    node.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.z = 4.7;
    scene.add(new THREE.AmbientLight(0xffffff, 1.65));
    const key = new THREE.PointLight(0x8ceaff, 25, 10);
    key.position.set(2, 2, 3); scene.add(key);
    const fill = new THREE.PointLight(0xff765e, 19, 10);
    fill.position.set(-2, -1, 2); scene.add(fill);
    const shape = new THREE.Shape();
    // A sharp, forward-moving N monogram: the diagonal reads as a rising arrow.
    shape.moveTo(-0.76, -0.82);
    shape.lineTo(-0.76, 0.82);
    shape.lineTo(-0.34, 0.82);
    shape.lineTo(0.36, -0.10);
    shape.lineTo(0.36, 0.82);
    shape.lineTo(0.76, 0.82);
    shape.lineTo(0.76, -0.82);
    shape.lineTo(0.34, -0.82);
    shape.lineTo(-0.36, 0.10);
    shape.lineTo(-0.36, -0.82);
    shape.closePath();
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.28, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.055, bevelThickness: 0.055 });
    geometry.center();
    const material = new THREE.MeshPhysicalMaterial({ color: 0x3978ff, metalness: 0.78, roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.08, emissive: 0x182b85, emissiveIntensity: 0.24 });
    const emblem = new THREE.Mesh(geometry, material);
    const group = new THREE.Group(); group.add(emblem); scene.add(group);
    const edges = new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 22), new THREE.LineBasicMaterial({ color: 0x9cecff, transparent: true, opacity: 0.95 }));
    group.add(edges);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.27, 0.035, 10, 72), new THREE.MeshStandardMaterial({ color: 0xff765e, metalness: 0.78, roughness: 0.2 }));
    ring.rotation.x = 0.85; ring.rotation.y = 0.25; group.add(ring);
    const clock = new THREE.Clock();
    let frame = 0;
    let active = true;
    const animate = () => {
      if (!active) return;
      frame = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      group.rotation.y = t * 0.28;
      group.rotation.x = Math.sin(t * 0.45) * 0.08;
      ring.rotation.z = t * 0.18;
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      renderer.dispose();
      geometry.dispose(); material.dispose(); edges.geometry.dispose(); (edges.material as THREE.Material).dispose();
      ring.geometry.dispose(); (ring.material as THREE.Material).dispose();
      if (node.contains(renderer.domElement)) node.removeChild(renderer.domElement);
    };
  }, [size]);
  return <span ref={host} className={compact ? "brand3d brand3d-compact" : "brand3d"} style={{ width: size, height: size }} aria-label="NEXORA three-dimensional N emblem" />;
}