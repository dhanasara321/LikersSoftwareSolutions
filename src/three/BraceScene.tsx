import { useEffect, useRef } from "react";
import * as THREE from "three";

import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * The 3D version of the brace frame.
 *
 * Two extruded braces hold a small wireframe core. The group follows the
 * pointer, drifts gently, and moves closer as the hero scrolls away.
 * Quality is reduced on phones, rendering pauses off-screen, and the scene
 * is replaced by a static drawing for reduced motion.
 */
export default function BraceScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const isMobile = window.matchMedia("(max-width: 767px)").matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    let baseZ = 9.4;
    camera.position.set(0, 0, baseZ);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: !isMobile,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio || 1, isMobile ? 1.35 : 1.8),
    );
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.setClearColor(0x000000, 0);

    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.maxWidth = "100%";
    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.setAttribute("aria-hidden", "true");
    mount.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const inkMaterial = new THREE.MeshStandardMaterial({
      color: 0x0d1117,
      roughness: 0.34,
      metalness: 0.16,
    });

    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x0d1117,
      roughness: 0.28,
      metalness: 0.25,
    });

    const signalMaterial = new THREE.MeshBasicMaterial({ color: 0x1e3fff });
    const frameMaterial = new THREE.LineBasicMaterial({
      color: 0x0d1117,
      transparent: true,
      opacity: 0.14,
    });
    const signalLineMaterial = new THREE.LineBasicMaterial({
      color: 0x1e3fff,
      transparent: true,
      opacity: 0.8,
    });

    const makeBraceCurve = (mirror: boolean) => {
      const coordinates: Array<[number, number]> = [
        [0.42, 2.35],
        [0.12, 2.3],
        [-0.16, 2.14],
        [-0.32, 1.86],
        [-0.36, 1.45],
        [-0.37, 0.9],
        [-0.38, 0.55],
        [-0.48, 0.32],
        [-0.72, 0.14],
        [-0.78, 0],
        [-0.72, -0.14],
        [-0.48, -0.32],
        [-0.38, -0.55],
        [-0.37, -0.9],
        [-0.36, -1.45],
        [-0.32, -1.86],
        [-0.16, -2.14],
        [0.12, -2.3],
        [0.42, -2.35],
      ];

      return new THREE.CatmullRomCurve3(
        coordinates.map(
          ([x, y]) => new THREE.Vector3(mirror ? -x : x, y, 0),
        ),
        false,
        "catmullrom",
        0.32,
      );
    };

    const tubeSegments = isMobile ? 90 : 180;
    const radialSegments = isMobile ? 8 : 12;

    const leftBrace = new THREE.Mesh(
      new THREE.TubeGeometry(
        makeBraceCurve(false),
        tubeSegments,
        0.045,
        radialSegments,
        false,
      ),
      inkMaterial,
    );
    leftBrace.position.x = -1.12;
    group.add(leftBrace);

    const rightBrace = new THREE.Mesh(
      new THREE.TubeGeometry(
        makeBraceCurve(true),
        tubeSegments,
        0.045,
        radialSegments,
        false,
      ),
      inkMaterial,
    );
    rightBrace.position.x = 1.12;
    group.add(rightBrace);

    const tipGeometry = new THREE.SphereGeometry(0.065, 12, 12);
    [
      [-0.7, 2.35],
      [-0.7, -2.35],
      [0.7, 2.35],
      [0.7, -2.35],
    ].forEach(([x, y]) => {
      const tip = new THREE.Mesh(tipGeometry, signalMaterial);
      tip.position.set(x, y, 0);
      group.add(tip);
    });

    const framePoints = [
      new THREE.Vector3(-2.35, 2.85, -0.75),
      new THREE.Vector3(2.35, 2.85, -0.75),
      new THREE.Vector3(2.35, -2.85, -0.75),
      new THREE.Vector3(-2.35, -2.85, -0.75),
    ];
    const frameGeometry = new THREE.BufferGeometry().setFromPoints([
      ...framePoints,
      framePoints[0],
    ]);
    group.add(new THREE.Line(frameGeometry, frameMaterial));

    const panel = new THREE.Mesh(
      new THREE.PlaneGeometry(2.2, 3.7),
      new THREE.MeshBasicMaterial({
        color: 0x1e3fff,
        transparent: true,
        opacity: 0.035,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
    );
    panel.position.z = -0.3;
    group.add(panel);

    const coreGroup = new THREE.Group();
    coreGroup.position.z = 0.15;

    const coreGeometry = new THREE.BoxGeometry(0.5, 0.5, 0.5);
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    const coreEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(coreGeometry),
      signalLineMaterial,
    );
    coreGroup.add(core, coreEdges);
    group.add(coreGroup);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.78, 0.008, 8, 96),
      new THREE.MeshBasicMaterial({
        color: 0x1e3fff,
        transparent: true,
        opacity: 0.7,
      }),
    );
    ring.rotation.x = Math.PI / 2.5;
    ring.position.z = 0.15;
    group.add(ring);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xf2f3f0, 1.6));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(4, 6, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x1e3fff, 1.1);
    fillLight.position.set(-5, -3, 3);
    scene.add(fillLight);

    const pointer = { x: 0, y: 0 };
    const smooth = { x: 0, y: 0 };
    let scrollProgress = 0;
    let visible = true;
    let frame = 0;

    const onPointerMove = (event: PointerEvent) => {
      pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
    };

    const onScroll = () => {
      scrollProgress = Math.min(
        1,
        Math.max(0, window.scrollY / window.innerHeight),
      );
    };

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;

      const aspect = width / height;
      baseZ = aspect < 1 ? 11.1 : 9.4;
      group.scale.setScalar(aspect < 1 ? 0.82 : 0.92);

      camera.aspect = aspect;
      camera.position.z = baseZ;
      camera.updateProjectionMatrix();

      renderer.setSize(width, height, false);

      if (reduced) {
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);
    resize();

    const clock = new THREE.Clock();

    const renderFrame = () => {
      frame = requestAnimationFrame(renderFrame);

      if (!visible || document.hidden) return;

      const time = clock.getElapsedTime();
      smooth.x += (pointer.x - smooth.x) * 0.045;
      smooth.y += (pointer.y - smooth.y) * 0.045;

      group.rotation.y = smooth.x * 0.18 + Math.sin(time * 0.18) * 0.035;
      group.rotation.x = -smooth.y * 0.1;
      group.position.y = Math.sin(time * 0.5) * 0.04;

      coreGroup.rotation.x = time * 0.22;
      coreGroup.rotation.y = time * 0.3;
      ring.rotation.z = time * 0.15;

      camera.position.z = baseZ - scrollProgress * 0.75;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };

    if (reduced) {
      group.rotation.set(-0.04, 0.12, 0);
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    } else {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      renderFrame();
    }

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(mount);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      intersectionObserver.disconnect();
      resizeObserver.disconnect();

      scene.traverse((object) => {
        if (
          object instanceof THREE.Mesh ||
          object instanceof THREE.Line ||
          object instanceof THREE.LineSegments
        ) {
          object.geometry?.dispose();
          const materials = Array.isArray(object.material)
            ? object.material
            : [object.material];
          materials.forEach((material) => material?.dispose());
        }
      });

      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [reduced]);

  return <div ref={mountRef} className="relative h-full w-full" />;
}
