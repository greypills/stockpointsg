"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef } from "react";
import type * as THREE from "three";
import { VENDING_ASSETS, VENDING_GEOMETRY } from "./vendingGeometry";

export interface CutawayFrameState {
  openAmount: number; // 0..1 door swing + camera orbit choreography
  hoverDrift: number; // -1..1 subtle alive float while open
  interiorGlow: number; // 0..1 studio interior & floor light boost when open
  paymentBeacon: number; // 0..1 pulsing #2997ff PayNow/NFC beacon intensity
  sealedRim: number; // 0..1 crisp #2997ff closed glass accent glow
}

export interface VendingMachineCutawayHandle {
  applyFrame: (state: CutawayFrameState) => void;
  getPaymentAnchorElement: () => HTMLDivElement | null;
}

export interface VendingMachineCutawayProps {
  className?: string;
  onAnchorReady?: () => void;
}

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

const DEFAULT_FRAME: CutawayFrameState = {
  openAmount: 0,
  hoverDrift: 0,
  interiorGlow: 0,
  paymentBeacon: 0,
  sealedRim: 0,
};

interface SceneController {
  render: (state: CutawayFrameState) => void;
  resize: (width: number, height: number) => void;
  dispose: () => void;
}

function resolveRenderOrder(meshName: string): number {
  if (meshName === "Touchscreen_Glass") return 21;
  if (meshName === "Door_Glass_Outer") return 20;
  if (meshName === "Door_Glass_Inner") return 19;
  if (meshName === "Door_Delivery_Flap") return 18;
  if (
    meshName.startsWith("Delivery_Bin") ||
    meshName.startsWith("Drink_Retainer_") ||
    meshName.startsWith("WaterBottle_") ||
    meshName.startsWith("GlassBottle_")
  ) {
    return 8;
  }
  return 0;
}

/**
 * Real-time Three.js scroll-driven 3D vending machine (`public/vending/vending_machine.glb`):
 * - Instant-paint closed WebP poster stays visible until the GLB renders its first frame (and acts as graceful fallback if WebGL is unavailable).
 * - Demand-driven rendering: zero idle rAF loop; redraws only when `applyFrame()` or resize fires.
 * - Dynamically projects `NFC_Screen_Face` into container coordinates so the Beat 03 `#2997ff` beacon & hairline SVG pointer lock onto the real 3D payment terminal.
 */
export const VendingMachineCutaway = forwardRef<
  VendingMachineCutawayHandle,
  VendingMachineCutawayProps
>(function VendingMachineCutaway({ className = "", onAnchorReady }, ref) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);
  const posterImgRef = useRef<HTMLImageElement>(null);
  const paymentAnchorRef = useRef<HTMLDivElement>(null);
  const beaconWrapRef = useRef<HTMLDivElement>(null);

  const frameStateRef = useRef<CutawayFrameState>(DEFAULT_FRAME);
  const controllerRef = useRef<SceneController | null>(null);
  const onAnchorReadyRef = useRef<(() => void) | undefined>(onAnchorReady);

  useEffect(() => {
    onAnchorReadyRef.current = onAnchorReady;
  }, [onAnchorReady]);

  const applyOverlays = (state: CutawayFrameState) => {
    const glow = clamp01(state.interiorGlow);
    const beacon = clamp01(state.paymentBeacon);
    const sealed = clamp01(state.sealedRim);

    if (ambientGlowRef.current) {
      ambientGlowRef.current.style.opacity = (
        0.1 +
        glow * 0.28 +
        sealed * 0.08 +
        beacon * 0.1
      ).toFixed(3);
    }
    if (beaconWrapRef.current) {
      beaconWrapRef.current.style.opacity = beacon.toFixed(3);
      beaconWrapRef.current.style.transform = `translate(-50%, -50%) scale(${(
        0.72 +
        beacon * 0.28
      ).toFixed(3)})`;
    }
  };

  useImperativeHandle(ref, () => ({
    applyFrame(state: CutawayFrameState) {
      frameStateRef.current = state;
      applyOverlays(state);
      controllerRef.current?.render(state);
    },
    getPaymentAnchorElement() {
      return paymentAnchorRef.current;
    },
  }));

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let disposed = false;
    let resizeObserver: ResizeObserver | null = null;
    let localController: SceneController | null = null;

    const init = async () => {
      try {
        const [T, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
          import("three"),
          import("three/examples/jsm/loaders/GLTFLoader.js"),
          import("three/examples/jsm/environments/RoomEnvironment.js"),
        ]);

        if (disposed) return;

        const renderer = new T.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.outputColorSpace = T.SRGBColorSpace;
        renderer.toneMapping = T.AgXToneMapping;
        renderer.toneMappingExposure = 1.08;

        const scene = new T.Scene();
        const pmremGenerator = new T.PMREMGenerator(renderer);
        pmremGenerator.compileEquirectangularShader();
        const roomEnv = new RoomEnvironment();
        const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
        scene.environment = envRT.texture;
        scene.environmentIntensity = 0.78;
        roomEnv.dispose();

        const initialWidth = Math.max(1, container.clientWidth);
        const initialHeight = Math.max(1, container.clientHeight);
        renderer.setSize(initialWidth, initialHeight, false);

        const camera = new T.PerspectiveCamera(
          38,
          initialWidth / initialHeight,
          0.1,
          40
        );

        // Balanced 3-point studio lighting matching the Blender hero look
        const keyLight = new T.DirectionalLight(0xfffaf2, 2.2);
        keyLight.position.set(-3.4, 2.8, 2.6);
        scene.add(keyLight);

        const fillLight = new T.DirectionalLight(0xdceaff, 1.0);
        fillLight.position.set(3.2, 1.4, 2.4);
        scene.add(fillLight);

        const rimLight = new T.DirectionalLight(0xeef5ff, 1.7);
        rimLight.position.set(-1.8, 2.5, -2.6);
        scene.add(rimLight);

        const interiorLight = new T.PointLight(0xe6f2ff, 1.1, 3.2, 1.6);
        interiorLight.position.set(-0.08, 1.42, 0.14);
        scene.add(interiorLight);

        const nfcAccentLight = new T.PointLight(0x2997ff, 0, 1.4, 2);
        nfcAccentLight.position.set(0.42, 0.94, 0.68);
        scene.add(nfcAccentLight);

        const loader = new GLTFLoader();
        const gltf = await loader.loadAsync(VENDING_ASSETS.model);

        if (disposed) {
          envRT.dispose();
          pmremGenerator.dispose();
          renderer.dispose();
          return;
        }

        const root = gltf.scene;
        const doorHinge = root.getObjectByName("Door_Hinge") ?? null;
        const nfcNode = root.getObjectByName("NFC_Screen_Face") ?? null;

        root.traverse((obj: THREE.Object3D) => {
          if (!(obj instanceof T.Mesh)) return;
          const order = resolveRenderOrder(obj.name);
          if (order > 0) {
            obj.renderOrder = order;
          }
          const mats = Array.isArray(obj.material)
            ? obj.material
            : [obj.material];
          for (const mat of mats) {
            if (!(mat instanceof T.MeshStandardMaterial)) continue;
            if (mat.name === "Mat_MatteBlack_Steel") {
              mat.envMapIntensity = 1.15;
            } else if (mat.name === "Mat_Clear_Glass") {
              mat.envMapIntensity = 1.35;
              mat.depthWrite = false;
            } else if (mat.transparent) {
              mat.depthWrite = false;
            }
          }
        });

        scene.add(root);

        const nfcWorldPos = new T.Vector3();
        const fallbackNfcPos = new T.Vector3(0.3875, 0.925, 0.4655);
        let hasAnnouncedClosedAnchor = false;

        const updateAnchorProjection = (isClosed: boolean) => {
          scene.updateMatrixWorld(true);
          if (nfcNode) {
            nfcNode.getWorldPosition(nfcWorldPos);
          } else {
            nfcWorldPos.copy(fallbackNfcPos);
          }
          nfcWorldPos.project(camera);
          const pctX = (nfcWorldPos.x * 0.5 + 0.5) * 100;
          const pctY = (-nfcWorldPos.y * 0.5 + 0.5) * 100;
          const left = `${pctX.toFixed(2)}%`;
          const top = `${pctY.toFixed(2)}%`;

          if (paymentAnchorRef.current) {
            paymentAnchorRef.current.style.left = left;
            paymentAnchorRef.current.style.top = top;
          }
          if (beaconWrapRef.current) {
            beaconWrapRef.current.style.left = left;
            beaconWrapRef.current.style.top = top;
          }

          if (isClosed && !hasAnnouncedClosedAnchor) {
            hasAnnouncedClosedAnchor = true;
            onAnchorReadyRef.current?.();
          }
        };

        const renderScene = (state: CutawayFrameState) => {
          const open = clamp01(state.openAmount);
          const drift = Math.min(1, Math.max(-1, state.hoverDrift));
          const glow = clamp01(state.interiorGlow);
          const beacon = clamp01(state.paymentBeacon);
          const sealed = clamp01(state.sealedRim);

          if (doorHinge) {
            const doorYaw =
              -open * degToRad(72) + drift * degToRad(1.8) * open;
            doorHinge.rotation.set(0, doorYaw, 0);
          }

          // Orbit smoothly from front-left (-16 deg) to front-right (+24 deg) as the left-hinged door swings open
          const az = degToRad(-16 + open * 40 + drift * 3.5 * open);
          const radius = 3.65 + open * 0.62;
          const targetX = open * -0.22;
          const targetY = 0.96;
          const targetZ = 0.04;
          camera.position.set(
            targetX + Math.sin(az) * radius,
            1.05 + open * 0.04,
            targetZ + Math.cos(az) * radius
          );
          camera.lookAt(targetX, targetY, targetZ);

          interiorLight.intensity = 1.1 + glow * 1.7;
          nfcAccentLight.intensity = Math.max(beacon * 1.5, sealed * 0.45);

          updateAnchorProjection(open < 0.01);
          renderer.render(scene, camera);
        };

        localController = {
          render: renderScene,
          resize(width: number, height: number) {
            const w = Math.max(1, width);
            const h = Math.max(1, height);
            camera.aspect = w / h;
            camera.updateProjectionMatrix();
            renderer.setSize(w, h, false);
            hasAnnouncedClosedAnchor = false;
            renderScene(frameStateRef.current);
          },
          dispose() {
            const geometries = new Set<THREE.BufferGeometry>();
            const materials = new Set<THREE.Material>();
            const textures = new Set<THREE.Texture>();
            root.traverse((obj: THREE.Object3D) => {
              if (!(obj instanceof T.Mesh)) return;
              geometries.add(obj.geometry);
              const mats = Array.isArray(obj.material)
                ? obj.material
                : [obj.material];
              for (const mat of mats) {
                materials.add(mat);
                if (mat instanceof T.MeshStandardMaterial) {
                  if (mat.map) textures.add(mat.map);
                  if (mat.normalMap) textures.add(mat.normalMap);
                  if (mat.roughnessMap) textures.add(mat.roughnessMap);
                  if (mat.metalnessMap) textures.add(mat.metalnessMap);
                  if (mat.emissiveMap) textures.add(mat.emissiveMap);
                }
              }
            });
            geometries.forEach((g) => g.dispose());
            textures.forEach((tex) => tex.dispose());
            materials.forEach((m) => m.dispose());
            envRT.dispose();
            pmremGenerator.dispose();
            renderer.dispose();
          },
        };

        controllerRef.current = localController;

        // First render with current scroll state, then cross-fade out poster seamlessly
        renderScene(frameStateRef.current);
        if (posterImgRef.current) {
          posterImgRef.current.style.opacity = "0";
        }
        canvas.style.opacity = "1";

        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver((entries) => {
            const entry = entries[0];
            if (!entry || !controllerRef.current) return;
            controllerRef.current.resize(
              entry.contentRect.width,
              entry.contentRect.height
            );
          });
          resizeObserver.observe(container);
        }
      } catch {
        // Keep the instant-paint WebP poster visible if WebGL or GLB loading fails
        if (posterImgRef.current) {
          posterImgRef.current.style.opacity = "1";
        }
      }
    };

    void init();

    return () => {
      disposed = true;
      resizeObserver?.disconnect();
      controllerRef.current = null;
      localController?.dispose();
      localController = null;
    };
  }, []);

  const { paymentReaderAnchor } = VENDING_GEOMETRY;

  return (
    <div
      className={`relative mx-auto flex w-full items-center justify-center overflow-visible select-none ${className}`}
    >
      {/* Aspect-locked 3:4 studio frame — sized compactly on mobile so pinned machine + all 3 cards fit 100svh */}
      <div
        ref={containerRef}
        className="relative mx-auto w-full overflow-visible max-w-[min(100%,248px,28.5svh)] sm:max-w-[min(100%,340px,36svh)] lg:max-w-[min(100%,375px,45vh)]"
        style={{
          aspectRatio: `${VENDING_GEOMETRY.width} / ${VENDING_GEOMETRY.height}`,
        }}
      >
        {/* Subtle back ambient halo (pure multi-stop radial gradient, zero CSS blur filter) */}
        <div
          ref={ambientGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[10%] will-change-[opacity]"
          style={{
            background:
              "radial-gradient(ellipse at 52% 46%, rgba(41,151,255,0.22) 0%, rgba(255,244,224,0.08) 34%, rgba(0,0,0,0) 70%)",
            opacity: 0.1,
          }}
        />

        {/* Instant-paint poster & non-WebGL fallback while 3D GLB streams in */}
        {/* eslint-disable @next/next/no-img-element */}
        <img
          ref={posterImgRef}
          src={VENDING_ASSETS.closed}
          alt="StockPoint 6-tray cashless smart vending machine"
          width={VENDING_GEOMETRY.width}
          height={VENDING_GEOMETRY.height}
          loading="eager"
          decoding="async"
          draggable={false}
          className="pointer-events-none relative h-full w-full object-fill transition-opacity duration-500 will-change-[opacity]"
          style={{ opacity: 1 }}
        />
        {/* eslint-enable @next/next/no-img-element */}

        {/* Real-time WebGL 3D canvas (fades in once GLB renders frame 0) */}
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 will-change-[opacity]"
          style={{ opacity: 0 }}
        />

        {/* Exact projected PayNow/NFC payment reader anchor & pulsing #2997ff beacon */}
        <div
          ref={paymentAnchorRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-0 w-0"
          style={{
            left: `${paymentReaderAnchor.x}%`,
            top: `${paymentReaderAnchor.y}%`,
          }}
        />
        <div
          ref={beaconWrapRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-8 w-8 will-change-[transform,opacity]"
          style={{
            left: `${paymentReaderAnchor.x}%`,
            top: `${paymentReaderAnchor.y}%`,
            transform: "translate(-50%, -50%) scale(0.72)",
            opacity: 0,
          }}
        >
          <span className="absolute inset-0 rounded-full border border-[#2997ff]/75 bg-[#2997ff]/15 motion-safe:animate-ping" />
          <span
            className="absolute inset-[5px] rounded-full border-[1.5px] border-[#2997ff]"
            style={{
              boxShadow: "0 0 14px rgba(41,151,255,0.85)",
            }}
          />
          <span
            className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2997ff]"
            style={{
              boxShadow: "0 0 8px rgba(255,255,255,0.92)",
            }}
          />
        </div>
      </div>
    </div>
  );
});
