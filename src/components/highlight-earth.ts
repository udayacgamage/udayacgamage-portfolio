import {
  AmbientLight,
  DirectionalLight,
  Mesh,
  MeshPhongMaterial,
  OrthographicCamera,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
} from "three";

export function mountHighlightEarth(canvas: HTMLCanvasElement, initialYaw: number) {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return;
  }

  const scene = new Scene();
  const camera = new OrthographicCamera(-1.05, 1.05, 1.05, -1.05, 0.1, 10);
  camera.position.z = 4;
  const geometry = new SphereGeometry(1, 64, 40);
  const material = new MeshPhongMaterial({ shininess: 12, specular: 0x14232d });
  const earth = new Mesh(geometry, material);
  earth.rotation.order = "ZXY";
  earth.rotation.x = 0.16;
  earth.rotation.z = 0.16;
  scene.add(earth, new AmbientLight(0xc3d9ff, 0.78));
  const sunlight = new DirectionalLight(0xfff3da, 2);
  sunlight.position.set(-3, 2, 4);
  scene.add(sunlight);
  let disposed = false;

  function render() {
    renderer.render(scene, camera);
  }

  function rotate(yaw: number) {
    earth.rotation.y = (105 + yaw) * (Math.PI / 180);
    if (material.map) render();
  }

  const sizeObserver = new ResizeObserver(() => {
    const size = canvas.clientWidth;
    if (!size) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(size, size, false);
    if (material.map) render();
  });
  sizeObserver.observe(canvas);
  rotate(initialYaw);
  const texture = new TextureLoader().load("/highlights-earth.webp", (loaded) => {
    if (disposed) return;
    loaded.colorSpace = SRGBColorSpace;
    material.map = loaded;
    material.needsUpdate = true;
    render();
    canvas.dataset.ready = "true";
  });

  return {
    rotate,
    dispose() {
      disposed = true;
      sizeObserver.disconnect();
      texture.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      delete canvas.dataset.ready;
    },
  };
}
