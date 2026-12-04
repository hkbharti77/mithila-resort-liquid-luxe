import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { ChevronDown, ChevronUp, Compass, Sun, Moon, Sparkles } from 'lucide-react';

// Pre-allocated scratch math helpers at module scope (zero GC in render loop)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _dummyObj = new THREE.Object3D();
const _color = new THREE.Color();

export type CameraPresetKey = 'courtyard' | 'altar' | 'aerial';
export type LightingMoodKey = 'twilight' | 'evening' | 'golden';

const CAMERA_PRESETS: Record<CameraPresetKey, { pos: [number, number, number]; target: [number, number, number]; label: string }> = {
  courtyard: {
    pos: [10.5, 5.2, 12.5],
    target: [0, 2.2, 0],
    label: 'Courtyard Vista',
  },
  altar: {
    pos: [0.2, 2.5, 6.4],
    target: [0, 1.9, 0],
    label: 'Mandap Altar',
  },
  aerial: {
    pos: [0.1, 15.5, 11.5],
    target: [0, 1.0, 0],
    label: 'Royal Aerial Plan',
  },
};

function createProceduralMarbleBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#cfcac2';
  ctx.fillRect(0, 0, 256, 256);

  // Subtle tile grid and stone veins
  ctx.strokeStyle = '#a89f94';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 256; i += 64) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 256);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(256, i);
    ctx.stroke();
  }

  // Organic subtle veins
  ctx.strokeStyle = '#e5e0d8';
  ctx.lineWidth = 1.2;
  for (let v = 0; v < 18; v++) {
    ctx.beginPath();
    const startX = (v * 37) % 256;
    const startY = (v * 53) % 256;
    ctx.moveTo(startX, startY);
    ctx.bezierCurveTo(
      (startX + 40) % 256,
      (startY + 25) % 256,
      (startX + 80) % 256,
      (startY - 20 + 256) % 256,
      (startX + 120) % 256,
      (startY + 35) % 256
    );
    ctx.stroke();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(6, 6);
  texture.anisotropy = maxAnisotropy;
  return texture;
}

interface MithilaMandap3DViewerProps {
  fullScreen?: boolean;
}

export const MithilaMandap3DViewer: React.FC<MithilaMandap3DViewerProps> = ({
  fullScreen = false,
}) => {
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetKey>('courtyard');
  const [lightingMood, setLightingMood] = useState<LightingMoodKey>('twilight');
  const [hudCollapsed, setHudCollapsed] = useState(false);

  // Mutable ref bridge so React state updates trigger on-demand renders without recreating WebGL context
  const sceneControllerRef = useRef<{
    setPreset: (preset: CameraPresetKey) => void;
    setMood: (mood: LightingMoodKey) => void;
  } | null>(null);

  useEffect(() => {
    const container = canvasMountRef.current;
    if (!container) return;

    // 1. Software-WebGL Guard per Three.js skill
    const isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 560;

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgColor = new THREE.Color('#230B14');
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2('#230B14', 0.025);

    // 2. Mandatory Studio Environment Reflection (RoomEnvironment + PMREMGenerator)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTexture = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTexture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 120);
    camera.position.set(...CAMERA_PRESETS.courtyard.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...CAMERA_PRESETS.courtyard.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.minDistance = 4;
    controls.maxDistance = 28;

    // 3. Studio PBR Lighting Rig (Warm Key Light + Cool Hemisphere Fill)
    const hemiLight = new THREE.HemisphereLight('#9688B8', '#4A202E', 0.85);
    hemiLight.position.set(0, 25, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFE5B4', 2.4);
    keyLight.position.set(12, 18, 10);
    keyLight.castShadow = !isSoftwareGl;
    const d = 12;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 45;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const altarPointLight = new THREE.PointLight('#FFAE52', 3.5, 14, 1.8);
    altarPointLight.position.set(0, 2.2, 0);
    scene.add(altarPointLight);

    // 4. Shared PBR Materials with varied roughness/metalness (>= 0.25 contrast)
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const bumpTex = createProceduralMarbleBumpTexture(maxAniso);

    const matPorcelain = new THREE.MeshStandardMaterial({
      color: '#F5F0E9',
      roughness: 0.72,
      metalness: 0.06,
      bumpMap: bumpTex,
      bumpScale: 0.015,
    });

    const matWarmSandstone = new THREE.MeshStandardMaterial({
      color: '#E8DED1',
      roughness: 0.82,
      metalness: 0.05,
      bumpMap: bumpTex,
      bumpScale: 0.025,
    });

    const matBrushedGold = new THREE.MeshPhysicalMaterial({
      color: '#D8B980',
      roughness: 0.2,
      metalness: 0.92,
      clearcoat: 0.6,
      clearcoatRoughness: 0.15,
    });

    const matVelvetBurgundy = new THREE.MeshPhysicalMaterial({
      color: '#63283E',
      roughness: 0.88,
      metalness: 0.05,
      sheen: 1.0,
      sheenColor: new THREE.Color('#D8B980'),
      sheenRoughness: 0.45,
    });

    const matLiquidWater = new THREE.MeshPhysicalMaterial({
      color: '#30101C',
      roughness: 0.08,
      metalness: 0.15,
      transmission: isSoftwareGl ? 0 : 0.78,
      transparent: true,
      opacity: isSoftwareGl ? 0.82 : 1.0,
      ior: 1.333,
      clearcoat: 1.0,
    });

    // 5. Outer Ground & Courtyard Reflecting Pool (offset on Y >= 0.02 to prevent Z-fighting)
    const groundGeo = new THREE.CircleGeometry(34, 48);
    groundGeo.rotateX(-Math.PI / 2);
    const groundMesh = new THREE.Mesh(groundGeo, matWarmSandstone);
    groundMesh.position.y = 0;
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    // Soft radial contact shadow plane under pavilion
    const shadowDiscGeo = new THREE.CircleGeometry(6.8, 36);
    shadowDiscGeo.rotateX(-Math.PI / 2);
    const shadowDiscMat = new THREE.MeshBasicMaterial({
      color: '#0D0408',
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const shadowDisc = new THREE.Mesh(shadowDiscGeo, shadowDiscMat);
    shadowDisc.position.y = 0.015;
    scene.add(shadowDisc);

    // Reflecting water pool surrounding the mandap island
    const poolGeo = new THREE.RingGeometry(4.4, 9.2, 48);
    poolGeo.rotateX(-Math.PI / 2);
    const poolMesh = new THREE.Mesh(poolGeo, matLiquidWater);
    poolMesh.position.y = 0.03;
    scene.add(poolMesh);

    // Gold pool curb border
    const poolBorderGeo = new THREE.TorusGeometry(9.2, 0.14, 12, 64);
    poolBorderGeo.rotateX(Math.PI / 2);
    const poolBorder = new THREE.Mesh(poolBorderGeo, matBrushedGold);
    poolBorder.position.y = 0.08;
    scene.add(poolBorder);

    // 6. COMPOSITE 10-PART ROYAL MITHILA MANDAP PAVILION (THREE.Group pivoted at bottom-center Y=0)
    const mandapGroup = new THREE.Group();
    mandapGroup.position.set(0, 0, 0);

    // Part 1 & 2: Two-tiered octagonal porcelain plinth base
    const baseLowerGeo = new THREE.CylinderGeometry(4.3, 4.5, 0.4, 8);
    const baseLower = new THREE.Mesh(baseLowerGeo, matPorcelain);
    baseLower.position.y = 0.2;
    baseLower.receiveShadow = true;
    baseLower.castShadow = true;
    mandapGroup.add(baseLower);

    const baseUpperGeo = new THREE.CylinderGeometry(3.7, 3.9, 0.35, 8);
    const baseUpper = new THREE.Mesh(baseUpperGeo, matPorcelain);
    baseUpper.position.y = 0.575;
    baseUpper.receiveShadow = true;
    baseUpper.castShadow = true;
    mandapGroup.add(baseUpper);

    // Part 3: Gold plinth inlay molding ring
    const plinthRingGeo = new THREE.TorusGeometry(3.75, 0.06, 12, 32);
    plinthRingGeo.rotateX(Math.PI / 2);
    const plinthRing = new THREE.Mesh(plinthRingGeo, matBrushedGold);
    plinthRing.position.y = 0.75;
    mandapGroup.add(plinthRing);

    // Part 4: Ceremonial arrival walkway bridge across reflecting pool
    const bridgeGeo = new THREE.BoxGeometry(2.2, 0.32, 5.6);
    const bridgeMesh = new THREE.Mesh(bridgeGeo, matPorcelain);
    bridgeMesh.position.set(0, 0.18, 6.4);
    bridgeMesh.receiveShadow = true;
    mandapGroup.add(bridgeMesh);

    const runnerGeo = new THREE.BoxGeometry(1.5, 0.04, 5.5);
    const runnerMesh = new THREE.Mesh(runnerGeo, matVelvetBurgundy);
    runnerMesh.position.set(0, 0.36, 6.4);
    mandapGroup.add(runnerMesh);

    // Part 5: Four LatheGeometry sculpted lotus columns
    const pillarPoints: THREE.Vector2[] = [
      new THREE.Vector2(0.38, 0),
      new THREE.Vector2(0.42, 0.25),
      new THREE.Vector2(0.28, 0.45),
      new THREE.Vector2(0.24, 1.8),
      new THREE.Vector2(0.22, 3.1),
      new THREE.Vector2(0.36, 3.35),
      new THREE.Vector2(0.44, 3.6),
    ];
    const pillarGeo = new THREE.LatheGeometry(pillarPoints, 20);
    const pillarCoords: [number, number][] = [
      [-2.1, -2.1],
      [2.1, -2.1],
      [-2.1, 2.1],
      [2.1, 2.1],
    ];
    for (const [px, pz] of pillarCoords) {
      const pillar = new THREE.Mesh(pillarGeo, matBrushedGold);
      pillar.position.set(px, 0.75, pz);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      mandapGroup.add(pillar);
    }

    // Part 6: Four TubeGeometry velvet burgundy floral toran arches between columns
    for (let side = 0; side < 4; side++) {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-2.0, 4.1, 2.1),
        new THREE.Vector3(-1.0, 3.65, 2.15),
        new THREE.Vector3(0, 3.95, 2.18),
        new THREE.Vector3(1.0, 3.65, 2.15),
        new THREE.Vector3(2.0, 4.1, 2.1),
      ]);
      const archGeo = new THREE.TubeGeometry(curve, 24, 0.14, 10, false);
      const archMesh = new THREE.Mesh(archGeo, matVelvetBurgundy);
      archMesh.rotation.y = (side * Math.PI) / 2;
      archMesh.castShadow = true;
      mandapGroup.add(archMesh);
    }

    // Part 7: Upper carved entablature cornice beam
    const corniceGeo = new THREE.CylinderGeometry(3.4, 3.55, 0.42, 8);
    const corniceMesh = new THREE.Mesh(corniceGeo, matPorcelain);
    corniceMesh.position.y = 4.55;
    corniceMesh.castShadow = true;
    mandapGroup.add(corniceMesh);

    // Part 8: LatheGeometry Ribbed Royal Lotus Dome
    const domePoints: THREE.Vector2[] = [
      new THREE.Vector2(3.1, 0),
      new THREE.Vector2(3.2, 0.35),
      new THREE.Vector2(2.75, 0.9),
      new THREE.Vector2(1.95, 1.55),
      new THREE.Vector2(0.85, 2.1),
      new THREE.Vector2(0.25, 2.45),
      new THREE.Vector2(0.0, 2.75),
    ];
    const domeGeo = new THREE.LatheGeometry(domePoints, 32);
    const domeMesh = new THREE.Mesh(domeGeo, matBrushedGold);
    domeMesh.position.y = 4.75;
    domeMesh.castShadow = true;
    mandapGroup.add(domeMesh);

    // Part 9: Golden Kalash Spire Finial atop Dome
    const finialGeo = new THREE.ConeGeometry(0.18, 0.85, 16);
    const finialMesh = new THREE.Mesh(finialGeo, matBrushedGold);
    finialMesh.position.y = 7.75;
    mandapGroup.add(finialMesh);

    // Part 10: Sacred Havan Kund (Altar) + Couple Throne Sinhasan at center
    const altarBaseGeo = new THREE.BoxGeometry(0.95, 0.38, 0.95);
    const altarBase = new THREE.Mesh(altarBaseGeo, matBrushedGold);
    altarBase.position.set(0, 0.94, 0.35);
    mandapGroup.add(altarBase);

    const flameMat = new THREE.MeshStandardMaterial({
      color: '#FFB347',
      emissive: '#FF6A00',
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });
    const flameGeo = new THREE.ConeGeometry(0.22, 0.55, 12);
    const flameMesh = new THREE.Mesh(flameGeo, flameMat);
    flameMesh.position.set(0, 1.38, 0.35);
    mandapGroup.add(flameMesh);

    // Couple velvet throne seats behind altar
    const throneSeatGeo = new THREE.BoxGeometry(2.1, 0.42, 0.85);
    const throneSeat = new THREE.Mesh(throneSeatGeo, matVelvetBurgundy);
    throneSeat.position.set(0, 0.96, -1.15);
    throneSeat.castShadow = true;
    mandapGroup.add(throneSeat);

    const throneBackGeo = new THREE.BoxGeometry(2.1, 0.95, 0.18);
    const throneBack = new THREE.Mesh(throneBackGeo, matBrushedGold);
    throneBack.position.set(0, 1.45, -1.5);
    throneBack.castShadow = true;
    mandapGroup.add(throneBack);

    scene.add(mandapGroup);

    // 7. INSTANCEDMESH (>20 repeated items): 36 Floating Golden Lotus Diyas around reflecting pool
    const diyaCount = 36;
    const diyaGeo = new THREE.CylinderGeometry(0.22, 0.12, 0.12, 12);
    const diyaMat = new THREE.MeshStandardMaterial({
      color: '#F0DEB8',
      emissive: '#FF9820',
      emissiveIntensity: 1.4,
      roughness: 0.25,
      metalness: 0.8,
    });
    const diyaInstanced = new THREE.InstancedMesh(diyaGeo, diyaMat, diyaCount);
    for (let i = 0; i < diyaCount; i++) {
      const angle = (i / diyaCount) * Math.PI * 2;
      const radius = i % 2 === 0 ? 5.6 : 7.8;
      _dummyObj.position.set(Math.cos(angle) * radius, 0.09, Math.sin(angle) * radius);
      const scale = 0.88 + (i % 3) * 0.12;
      _dummyObj.scale.set(scale, scale, scale);
      _dummyObj.rotation.y = angle;
      _dummyObj.updateMatrix();
      diyaInstanced.setMatrixAt(i, _dummyObj.matrix);

      _color.setHSL(0.09 + (i % 4) * 0.01, 0.9, 0.62);
      diyaInstanced.setColorAt(i, _color);
    }
    diyaInstanced.instanceMatrix.needsUpdate = true;
    if (diyaInstanced.instanceColor) diyaInstanced.instanceColor.needsUpdate = true;
    diyaInstanced.computeBoundingSphere();
    scene.add(diyaInstanced);

    // 8. INSTANCEDMESH: 24 Perimeter Royal Courtyard Bollard Lamps (Natural Outdoor Perimeter)
    const bollardCount = 24;
    const bollardGeo = new THREE.CylinderGeometry(0.16, 0.22, 1.35, 10);
    const bollardInstanced = new THREE.InstancedMesh(bollardGeo, matPorcelain, bollardCount);
    for (let i = 0; i < bollardCount; i++) {
      const angle = (i / bollardCount) * Math.PI * 2;
      const radius = 12.2;
      _dummyObj.position.set(Math.cos(angle) * radius, 0.675, Math.sin(angle) * radius);
      _dummyObj.scale.set(1, 1, 1);
      _dummyObj.updateMatrix();
      bollardInstanced.setMatrixAt(i, _dummyObj.matrix);
    }
    bollardInstanced.instanceMatrix.needsUpdate = true;
    bollardInstanced.computeBoundingSphere();
    scene.add(bollardInstanced);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // 9. Coalesced On-Demand Rendering + Smooth Damped Camera Preset Transitions
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let activeTransition = false;
    let lastTime = performance.now();

    _targetPos.set(...CAMERA_PRESETS.courtyard.pos);
    _targetLook.set(...CAMERA_PRESETS.courtyard.target);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (!gl || typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        renderDirty = false;
        const dt = Math.min((now - lastTime) / 1000, 0.1);
        lastTime = now;

        if (activeTransition) {
          const alpha = isSoftwareGl ? 1 : 1 - Math.exp(-6 * dt);
          camera.position.lerp(_targetPos, alpha);
          controls.target.lerp(_targetLook, alpha);

          if (
            camera.position.distanceToSquared(_targetPos) < 0.002 &&
            controls.target.distanceToSquared(_targetLook) < 0.002
          ) {
            camera.position.copy(_targetPos);
            controls.target.copy(_targetLook);
            activeTransition = false;
          } else {
            renderDirty = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || activeTransition) {
            requestRender();
          }
        };

        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    // Cancel scripted transition when user grabs OrbitControls manually
    const onControlStart = () => {
      activeTransition = false;
    };
    const onControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    // Expose preset and lighting switchers to React UI
    sceneControllerRef.current = {
      setPreset: (presetKey: CameraPresetKey) => {
        const p = CAMERA_PRESETS[presetKey];
        _targetPos.set(...p.pos);
        _targetLook.set(...p.target);
        activeTransition = true;
        lastTime = performance.now();
        requestRender();
      },
      setMood: (moodKey: LightingMoodKey) => {
        if (moodKey === 'twilight') {
          scene.background = new THREE.Color('#230B14');
          scene.fog = new THREE.FogExp2('#230B14', 0.025);
          keyLight.color.set('#FFE5B4');
          keyLight.intensity = 2.4;
          hemiLight.color.set('#9688B8');
          hemiLight.groundColor.set('#4A202E');
        } else if (moodKey === 'evening') {
          scene.background = new THREE.Color('#13070C');
          scene.fog = new THREE.FogExp2('#13070C', 0.03);
          keyLight.color.set('#D8B980');
          keyLight.intensity = 1.65;
          hemiLight.color.set('#4B3D60');
          hemiLight.groundColor.set('#260D16');
        } else {
          scene.background = new THREE.Color('#3B1623');
          scene.fog = new THREE.FogExp2('#3B1623', 0.02);
          keyLight.color.set('#FFF1D0');
          keyLight.intensity = 3.0;
          hemiLight.color.set('#F0DEB8');
          hemiLight.groundColor.set('#63283E');
        }
        requestRender();
      },
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };
    window.addEventListener('resize', handleResize);

    // Initial render
    requestRender();

    return () => {
      window.removeEventListener('resize', handleResize);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      controls.dispose();
      bumpTex.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  const handlePresetClick = (preset: CameraPresetKey) => {
    setActivePreset(preset);
    sceneControllerRef.current?.setPreset(preset);
  };

  const handleMoodClick = (mood: LightingMoodKey) => {
    setLightingMood(mood);
    sceneControllerRef.current?.setMood(mood);
  };

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[36px] border border-[#D8B980]/40 shadow-[0_24px_64px_rgba(48,16,28,0.28)] bg-[#230B14] ${
        fullScreen ? 'h-[78vh] min-h-[540px]' : 'h-[540px] sm:h-[620px]'
      }`}
      data-testid="mithila-3d-mandap-viewer"
    >
      {/* Isolated WebGL Canvas Ref Container (outside sibling React HUD overlays) */}
      <div ref={canvasMountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Minimal Top-Left Architectural Spec Badge (No backdrop-filter over active WebGL canvas) */}
      <div className="absolute top-5 left-5 z-10 pointer-events-none bg-[#19171A]/90 border border-[#D8B980]/40 rounded-2xl px-4 py-2.5 text-[#FBF8F3] shadow-lg">
        <p className="text-[10px] uppercase tracking-[0.24em] text-[#D8B980] font-semibold">
          INTERACTIVE 3D ARCHITECTURAL PAVILION
        </p>
        <p className="font-heading text-base sm:text-lg text-[#FBF8F3] mt-0.5">
          The Royal Mithila Lotus Mandap & Reflecting Courtyard
        </p>
      </div>

      {/* Unified Collapsible Bottom Control Dock (<= 15% footprint, solid rgba surface without backdrop-filter over WebGL) */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 w-[94%] max-w-[780px] flex flex-col items-center">
        <button
          type="button"
          onClick={() => setHudCollapsed(!hudCollapsed)}
          aria-expanded={!hudCollapsed}
          className="mb-2 px-4 py-1.5 rounded-full bg-[#19171A]/90 border border-[#D8B980]/45 text-[#F0DEB8] text-xs font-semibold inline-flex items-center gap-1.5 shadow-md hover:bg-[#30101C] transition-colors cursor-pointer"
        >
          {hudCollapsed ? (
            <>
              <ChevronUp className="w-3.5 h-3.5" />
              <span>Show 3D Controls</span>
            </>
          ) : (
            <>
              <ChevronDown className="w-3.5 h-3.5" />
              <span>Hide Controls</span>
            </>
          )}
        </button>

        {!hudCollapsed && (
          <div className="w-full bg-[#19171A]/92 border border-[#D8B980]/45 rounded-3xl px-4 py-3 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FBF8F3]">
            {/* Camera Viewpoint Presets */}
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <span className="text-[#D8B980] font-semibold uppercase tracking-wider mr-1 inline-flex items-center gap-1">
                <Compass className="w-3.5 h-3.5" />
                View:
              </span>
              {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handlePresetClick(key)}
                  className={`px-3 py-1.5 rounded-full font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    activePreset === key
                      ? 'bg-[#D8B980] text-[#30101C] font-semibold'
                      : 'bg-[#30101C]/80 text-[#E8DED1] hover:bg-[#63283E]'
                  }`}
                >
                  {CAMERA_PRESETS[key].label}
                </button>
              ))}
            </div>

            {/* Lighting Ambience Switcher */}
            <div className="flex items-center gap-1.5 flex-wrap justify-center">
              <span className="text-[#D8B980] font-semibold uppercase tracking-wider mr-1">
                Ambience:
              </span>
              <button
                type="button"
                onClick={() => handleMoodClick('twilight')}
                className={`px-3 py-1.5 rounded-full font-medium inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                  lightingMood === 'twilight'
                    ? 'bg-[#D8B980] text-[#30101C] font-semibold'
                    : 'bg-[#30101C]/80 text-[#E8DED1] hover:bg-[#63283E]'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                Twilight
              </button>
              <button
                type="button"
                onClick={() => handleMoodClick('golden')}
                className={`px-3 py-1.5 rounded-full font-medium inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                  lightingMood === 'golden'
                    ? 'bg-[#D8B980] text-[#30101C] font-semibold'
                    : 'bg-[#30101C]/80 text-[#E8DED1] hover:bg-[#63283E]'
                }`}
              >
                <Sun className="w-3 h-3" />
                Golden Hour
              </button>
              <button
                type="button"
                onClick={() => handleMoodClick('evening')}
                className={`px-3 py-1.5 rounded-full font-medium inline-flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                  lightingMood === 'evening'
                    ? 'bg-[#D8B980] text-[#30101C] font-semibold'
                    : 'bg-[#30101C]/80 text-[#E8DED1] hover:bg-[#63283E]'
                }`}
              >
                <Moon className="w-3 h-3" />
                Starlit Reception
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
