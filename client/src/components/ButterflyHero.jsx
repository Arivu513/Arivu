import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import * as THREE from 'three';

export default function ButterflyHero() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const replayTriggerRef = useRef(null);
  const [landed, setLanded] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const cv = canvasRef.current;
    if (!hero || !cv) return undefined;

    const V3 = THREE.Vector3;
    const DUR = 10; // Slow, graceful 10-second flight
    const sm = (a, b, v) => {
      const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    const rnd = (i) => {
      const s = Math.sin(i * 12.9898) * 43758.5453;
      return s - Math.floor(s);
    };

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true });
    } catch {
      cv.style.display = 'none';
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    cam.position.set(0, 0, 14);

    // Soft studio environment
    {
      const c = document.createElement('canvas');
      c.width = 4;
      c.height = 256;
      const x = c.getContext('2d');
      const g = x.createLinearGradient(0, 0, 0, 256);
      g.addColorStop(0, '#eef7ff');
      g.addColorStop(0.5, '#fff6e0');
      g.addColorStop(1, '#e3d5b3');
      x.fillStyle = g;
      x.fillRect(0, 0, 4, 256);
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      const es = new THREE.Scene();
      es.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide })));
      const pmrem = new THREE.PMREMGenerator(renderer);
      scene.environment = pmrem.fromScene(es, 0.04).texture;
      pmrem.dispose();
    }

    scene.add(new THREE.HemisphereLight(0xf5f9ff, 0xf3e4be, 0.72));
    const sun = new THREE.DirectionalLight(0xfff4d8, 1.55);
    sun.position.set(-4, 6, 9);
    scene.add(sun);

    /* ---------- ARIVU Logo Butterfly (Exact Swept-Wing Stained-Glass Silhouette) ---------- */
    function logoButterflyTexture() {
      const S = 2.8;
      const c = document.createElement('canvas');
      c.width = 320;
      c.height = 512;
      const g = c.getContext('2d');

      // Swept monarch-style forewing with graceful upward apex & gentle outer curve, plus rounded hindwing
      const F = new Path2D('M101 96 C 108 58, 134 22, 178 10 C 198 5, 206 18, 196 42 C 186 64, 178 82, 166 96 C 150 108, 124 108, 101 101 Z');
      const H = new Path2D('M101 101 C 126 102, 154 110, 162 134 C 169 158, 152 184, 124 180 C 105 177, 98 144, 101 101 Z');

      g.setTransform(S, 0, 0, S, -101 * S, -4 * S);

      // Deep, rich dark forest-black leading
      g.fillStyle = '#0B1207';
      g.fill(F);
      g.fill(H);

      const drawCell = (pathStr, color) => {
        g.fillStyle = color;
        g.fill(new Path2D(pathStr));
      };

      // Forewing: 2 golden apex cells
      drawCell('M172 17 C 185 13, 195 16, 191 28 C 186 38, 174 37, 169 28 Z', '#EBB51E');
      drawCell('M152 25 C 162 18, 170 22, 166 34 C 160 40, 150 36, 152 25 Z', '#EBB51E');

      // Forewing: long sweeping burnt-orange wedges
      drawCell('M114 68 C 128 42, 154 34, 176 42 C 182 47, 176 58, 156 62 C 136 66, 120 72, 114 68 Z', '#C7541F');
      drawCell('M112 76 C 132 66, 156 62, 168 68 C 170 75, 154 80, 134 80 C 120 80, 112 79, 112 76 Z', '#C7541F');

      // Forewing: sweeping deep teal central wedge
      drawCell('M110 85 C 130 80, 154 78, 166 84 C 166 91, 148 94, 128 93 C 116 92, 110 89, 110 85 Z', '#246668');

      // Forewing: golden yellow wedge & olive green lower wedge
      drawCell('M110 95 C 128 92, 148 92, 158 98 C 154 104, 134 105, 116 101 Z', '#E8B024');
      drawCell('M108 103 C 124 103, 142 106, 148 116 C 140 122, 120 118, 108 108 Z', '#55701F');

      // Forewing outer margin pebble dots
      drawCell('M178 46 C 186 43, 190 48, 185 57 C 178 60, 174 53, 178 46 Z', '#EBB51E');
      drawCell('M170 64 C 178 62, 182 68, 176 76 C 168 78, 165 70, 170 64 Z', '#55701F');
      drawCell('M164 82 C 171 81, 174 87, 169 93 C 162 95, 160 88, 164 82 Z', '#C7541F');

      // Hindwing: scattered organic pebble dots + large bottom burnt-orange bean
      drawCell('M146 118 C 155 117, 160 124, 154 132 C 146 134, 142 125, 146 118 Z', '#EBB51E');
      drawCell('M132 122 C 140 120, 144 127, 138 134 C 131 135, 128 128, 132 122 Z', '#55701F');
      drawCell('M142 136 C 152 135, 157 143, 150 151 C 141 153, 137 144, 142 136 Z', '#246668');
      drawCell('M124 136 C 133 136, 138 143, 132 151 C 124 152, 120 144, 124 136 Z', '#E8B024');
      drawCell('M112 134 C 119 135, 122 142, 117 148 C 111 149, 108 141, 112 134 Z', '#C7541F');
      drawCell('M113 156 C 128 152, 146 155, 146 168 C 138 178, 116 176, 110 165 Z', '#C7541F');

      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = 8;
      return t;
    }

    const wt = logoButterflyTexture();
    const wingMat = new THREE.MeshPhysicalMaterial({
      map: wt,
      alphaTest: 0.4,
      alphaToCoverage: true,
      side: THREE.DoubleSide,
      roughness: 0.65,
      iridescence: 0.12,
      iridescenceIOR: 1.4,
      sheen: 0.08,
      sheenColor: new THREE.Color(0xffe0a3),
      envMapIntensity: 0.42,
    });

    function makeWing() {
      const g = new THREE.PlaneGeometry(1.15, 2.1, 14, 16);
      g.rotateX(Math.PI / 2);
      g.translate(0.57, 0, -0.05);
      const p = g.attributes.position;
      for (let i = 0; i < p.count; i++) {
        const x = p.getX(i);
        p.setY(i, p.getY(i) + 0.08 * x * x);
      }
      g.computeVertexNormals();
      return new THREE.Mesh(g, wingMat);
    }

    const bf = new THREE.Group();
    const fl = new THREE.Group();
    const wr = new THREE.Group();
    const wl = new THREE.Group();
    wr.add(makeWing());
    wl.add(makeWing());
    wl.scale.x = -1;

    const bm = new THREE.MeshStandardMaterial({ color: 0x0b1207, roughness: 0.6 });

    // Tapered abdomen (wider near thorax, gently tapering to a rounded tip at the bottom)
    const abdomenPts = [
      new THREE.Vector2(0.0, -0.44),
      new THREE.Vector2(0.028, -0.36),
      new THREE.Vector2(0.048, -0.18),
      new THREE.Vector2(0.056, 0.02),
      new THREE.Vector2(0.045, 0.14),
      new THREE.Vector2(0.0, 0.18),
    ];
    const abdomen = new THREE.Mesh(new THREE.LatheGeometry(abdomenPts, 16).rotateX(Math.PI / 2), bm);

    // Rounded oval thorax where the wings attach
    const thorax = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 12), bm);
    thorax.scale.set(0.95, 1.0, 1.45);
    thorax.position.set(0, 0, 0.14);

    // Distinct smaller round head nestled neatly at top of thorax
    const hd = new THREE.Mesh(new THREE.SphereGeometry(0.048, 16, 12), bm);
    hd.position.set(0, 0.01, 0.28);

    fl.add(abdomen, thorax, hd, wr, wl);

    // Shorter, gracefully outward-curving antennae with teardrop club tips (matching logo)
    [-1, 1].forEach((s) => {
      const antCurve = new THREE.QuadraticBezierCurve3(
        new V3(s * 0.018, 0.01, 0.31),
        new V3(s * 0.09, 0.11, 0.54),
        new V3(s * 0.22, 0.21, 0.62)
      );
      fl.add(new THREE.Mesh(new THREE.TubeGeometry(antCurve, 14, 0.0085, 6), bm));
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.019, 10, 8), bm);
      tip.scale.set(1.2, 0.9, 1.35);
      tip.position.set(s * 0.22, 0.21, 0.62);
      fl.add(tip);
    });

    bf.add(fl);
    scene.add(bf);

    // Soft ambient golden sunlight motes drifting gently
    const moteCount = 24;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (rnd(i + 1) - 0.5) * 14;
      motePos[i * 3 + 1] = (rnd(i + 41) - 0.5) * 8;
      motePos[i * 3 + 2] = (rnd(i + 81) - 0.5) * 4;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePos, 3));
    const moteMat = new THREE.PointsMaterial({
      color: 0xf6cf73,
      size: 0.08,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    /* ---------- Layout, 250px x 300px Sizing, Logo-Pose Landing on Right ---------- */
    let visW = 1;
    let visH = 1;
    const targetPos = new V3();

    function resize() {
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      visH = 2 * cam.position.z * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
      visW = visH * cam.aspect;

      const wide = cam.aspect > 1.15;
      // Exact screen-space sizing: 250px x 300px on desktop, 0.52x on mobile
      const pxToWorld = visH / Math.max(h, 1);
      const mobileFactor = wide ? 1 : 0.52;
      const scaleX = (250 * mobileFactor * pxToWorld) / 2.3;
      const scaleZ = (300 * mobileFactor * pxToWorld) / 2.1;
      const uniformY = (scaleX + scaleZ) * 0.5;
      fl.scale.set(scaleX, uniformY, scaleZ);

      // Desktop: right at 60% from left; Mobile: centered in the 305px open bottom stage (170px from bottom)
      const mobileCenterY = -visH * 0.5 + 170 * pxToWorld;
      targetPos.set(
        wide ? visW * 0.10 : -visW * 0.13,
        wide ? 0.02 : mobileCenterY,
        0.5
      );
    }
    window.addEventListener('resize', resize);
    resize();

    // Upright side-profile landing pose matching the butterfly on the left of "arivu" in the logo:
    // Body upright (+Z_local -> +Y_world), wings extending LEFT (-X_world) and slightly forward
    const upLocal = new V3(0, 1, 0);
    const wingUpLocal = new V3(-0.94, 0, 0.34).normalize();
    const rightLocal = new V3().crossVectors(wingUpLocal, upLocal).normalize();
    const qLand = new THREE.Quaternion().setFromRotationMatrix(
      new THREE.Matrix4().makeBasis(rightLocal, wingUpLocal, upLocal)
    );

    const qroll = new THREE.Quaternion().setFromAxisAngle(new V3(0, 0, 1), 0.72);
    const dummy = new THREE.Object3D();
    const qFly = new THREE.Quaternion();

    let el = -0.35;
    let last = performance.now();
    let ph = 0;
    let seen = true;
    let rafId = 0;
    let isLandedNow = false;

    replayTriggerRef.current = () => {
      el = -0.2;
      isLandedNow = false;
      setLanded(false);
    };

    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !seen) {
        el = -0.2;
        isLandedNow = false;
        setLanded(false);
      }
      seen = e.isIntersecting;
    });
    observer.observe(hero);

    function loop(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const time = now / 1000;
      if (seen) el += dt;

      motes.rotation.y = time * 0.02;
      motes.position.y = Math.sin(time * 0.35) * 0.1;

      const u = Math.min(Math.max(el, 0) / DUR, 1);
      const s = sm(0.78, 1, u);

      if (u >= 1 && !isLandedNow) {
        isLandedNow = true;
        setLanded(true);
      }

      if (u < 1) {
        const wide = cam.aspect > 1.15;
        const bz = new THREE.CubicBezierCurve3(
          new V3(-visW / 2 - 2.6, wide ? visH * 0.14 : -visH * 0.10, 1.2),
          new V3(-visW * 0.14, wide ? -visH * 0.24 : -visH * 0.34, 2.8),
          new V3(targetPos.x - visW * 0.16, targetPos.y + (wide ? visH * 0.32 : visH * 0.12), 2.2),
          targetPos
        );
        const e = 1 - Math.pow(1 - u, 2);
        const e2 = 1 - Math.pow(1 - Math.min(1, u + 0.01), 2);
        const p = bz.getPoint(e);
        const q = bz.getPoint(Math.max(e2, e + 0.001));
        p.y += Math.sin(u * 22) * 0.14 * (1 - u) * (1 - u);
        bf.position.copy(p);
        dummy.position.copy(p);
        dummy.lookAt(q);
        qFly.copy(dummy.quaternion).multiply(qroll);
        bf.quaternion.copy(qFly).slerp(qLand, s);
      } else {
        bf.position.copy(targetPos);
        bf.quaternion.copy(qLand);
      }

      // Slow, graceful wing-flap in flight -> folded/resting logo pose with subtle breath once landed
      ph += dt * (18 * (1 - s) + 1.8 * s);
      const th = 0.28 * (1 - s) + 1.08 * s + (0.72 * (1 - s) + 0.12 * s) * Math.sin(ph);
      wr.rotation.z = th;
      wl.rotation.z = -th;

      renderer.render(scene, cam);
      rafId = requestAnimationFrame(loop);
    }
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      observer.disconnect();
      renderer.dispose();
    };
  }, []);

  return (
    <section className="butterfly-hero-3d" ref={heroRef} aria-label="Welcome">
      <canvas ref={canvasRef} className="butterfly-canvas" aria-hidden="true" />
      <div className="container butterfly-hero-inner">
        <div className="butterfly-glass-card">
          <h1 className="butterfly-title">See. Feel. Shine.</h1>
          <div className="butterfly-accent-line" aria-hidden="true" />
          <p className="butterfly-lead">
            Like a butterfly emerging into morning light—step into a calm, confidential space for awareness and lasting transformation.
          </p>
          <div className="btn-group">
            <Link to="/for-businesses" className="btn btn-primary">For Businesses</Link>
            <Link to="/for-individuals" className="btn btn-secondary">For Individuals</Link>
          </div>
          <div className="butterfly-pillars" aria-label="Core philosophy">
            <span>Clarity</span>
            <span aria-hidden="true">·</span>
            <span>Well-being</span>
            <span aria-hidden="true">·</span>
            <span>Leadership</span>
          </div>
        </div>
      </div>

      {/* Exact "arivu" wordmark cropped from the logo image, hidden at start and fading in beside the landed butterfly */}
      <div className={`butterfly-arivu-wordmark${landed ? ' visible' : ''}`} aria-hidden="true">
        <img
          src="/assets/images/arivu-new-web (1).png"
          alt=""
          className="butterfly-arivu-wordmark-img"
        />
      </div>

      <button
        type="button"
        className="butterfly-replay-btn"
        aria-label="Replay Flight"
        title="Replay Flight"
        onClick={() => replayTriggerRef.current && replayTriggerRef.current()}
      >
        <span aria-hidden="true">↻</span>
      </button>
    </section>
  );
}
