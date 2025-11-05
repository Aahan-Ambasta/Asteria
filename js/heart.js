(() => {
  let scene, camera, renderer, particles, geometry, material, controls;
  const stage = document.getElementById('heart-stage');
  if (!stage) return;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function init() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(70, stage.clientWidth / stage.clientHeight, 0.1, 5000);
    camera.position.set(0, 0, 500);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(stage.clientWidth, stage.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    stage.appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false; controls.enablePan = false; controls.enableRotate = false;

    const pathData = "M300,107.77C284.68,55.67,239.76,0,162.31,0,64.83,0,0,82.08,0,171.71c0,.48,0,.95,0,1.43-.52,19.5,0,217.94,299.87,379.69v0l0,0,.05,0,0,0,0,0v0C600,391.08,600.48,192.64,600,173.14c0-.48,0-.95,0-1.43C600,82.08,535.17,0,437.69,0,360.24,0,315.32,55.67,300,107.77";
    const svgPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    svgPath.setAttribute('d', pathData);

    const length = svgPath.getTotalLength();
    const vertices = [];
    for (let i = 0; i < length; i += 0.8) {
      const pt = svgPath.getPointAtLength(i);
      const v = new THREE.Vector3(pt.x, -pt.y, 0);
      v.x += (Math.random() - 0.5) * 24;
      v.y += (Math.random() - 0.5) * 24;
      v.z += (Math.random() - 0.5) * 60;
      vertices.push(v);
    }

    geometry = new THREE.BufferGeometry().setFromPoints(vertices);
    material = new THREE.PointsMaterial({
      color: new THREE.Color('#6fa3ff'),
      size: 3,
      blending: THREE.AdditiveBlending,
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    });
    particles = new THREE.Points(geometry, material);
    particles.position.x -= 600 / 2;
    particles.position.y += 552 / 2;
    scene.add(particles);

    if (!prefersReduced) {
      gsap.fromTo(scene.rotation, { y: -0.12 }, { y: 0.12, duration: 3, repeat: -1, yoyo: true, ease: 'power2.inOut' });
      const targetLav = new THREE.Color('#b39ddb');
      gsap.to(material.color, { r: targetLav.r, g: targetLav.g, b: targetLav.b, duration: 4, repeat: -1, yoyo: true, ease: 'sine.inOut' });
    }

    render();
  }

  function render() {
    renderer.render(scene, camera);
    requestAnimationFrame(render);
  }
  function resize() {
    if (!renderer) return;
    const w = stage.clientWidth, h = stage.clientHeight;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
  window.addEventListener('resize', resize, { passive: true });
})();
