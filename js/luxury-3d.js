import * as THREE from "https://unpkg.com/three@0.164.1/build/three.module.js";

const canvases = document.querySelectorAll("[data-jewel-scene]");

canvases.forEach((canvas) => {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.set(0, 0.25, 6.2);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;

  const group = new THREE.Group();
  scene.add(group);

  const gold = new THREE.MeshPhysicalMaterial({
    color: 0xf5bd55,
    metalness: 0.92,
    roughness: 0.21,
    clearcoat: 0.75,
    clearcoatRoughness: 0.12
  });
  const rose = new THREE.MeshPhysicalMaterial({
    color: 0xf0a7b3,
    metalness: 0.78,
    roughness: 0.26,
    clearcoat: 0.7
  });
  const gem = new THREE.MeshPhysicalMaterial({
    color: canvas.dataset.jewelScene === "silver" ? 0xe8f0f2 : 0xf8c5d2,
    roughness: 0.03,
    transmission: 0.28,
    thickness: 0.7,
    clearcoat: 1
  });

  scene.add(new THREE.HemisphereLight(0xffffff, 0x6e2f46, 2.4));
  const key = new THREE.DirectionalLight(0xffffff, 4.2);
  key.position.set(4, 5, 5);
  scene.add(key);
  const blush = new THREE.PointLight(0xffdbe4, 35, 12);
  blush.position.set(-3, 1, 3);
  scene.add(blush);

  buildScene(canvas.dataset.jewelScene || "gold", group, gold, rose, gem);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
    renderer.setSize(rect.width, rect.height, false);
  }

  window.addEventListener("resize", resize);
  resize();

  function animate(time) {
    requestAnimationFrame(animate);
    const t = time * 0.001;
    group.rotation.y = t * 0.32;
    group.rotation.x = Math.sin(t * 0.8) * 0.08;
    group.children.forEach((child, index) => {
      child.position.y += Math.sin(t + index) * 0.0009;
    });
    renderer.render(scene, camera);
  }

  animate(0);
});

function buildScene(type, group, gold, rose, gem) {
  const mainRing = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.12, 48, 170), gold);
  mainRing.rotation.x = Math.PI / 2.4;
  mainRing.rotation.z = -0.1;
  group.add(mainRing);

  const accentRing = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.045, 32, 140), rose);
  accentRing.rotation.x = Math.PI / 2.1;
  accentRing.position.set(-0.72, -0.18, -0.18);
  group.add(accentRing);

  const stone = new THREE.Mesh(new THREE.OctahedronGeometry(type === "bridal" ? 0.45 : 0.35, 0), gem);
  stone.position.set(0.04, 1.02, 0.12);
  stone.scale.set(1, 0.76, 1);
  group.add(stone);

  const pendant = new THREE.Mesh(new THREE.TorusKnotGeometry(0.34, 0.035, 80, 8, 2, 3), gold);
  pendant.position.set(1.42, -0.56, 0.18);
  pendant.scale.set(0.75, 1, 0.35);
  group.add(pendant);

  const smallStoneGeometry = new THREE.OctahedronGeometry(0.045, 0);
  const count = type === "bridal" ? 18 : 12;
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const radius = type === "silver" ? 1.1 : 1.28;
    const smallStone = new THREE.Mesh(smallStoneGeometry, gem);
    smallStone.position.set(Math.cos(angle) * radius, Math.sin(angle) * 0.36 - 0.1, Math.sin(angle) * 0.22);
    group.add(smallStone);
  }
}
