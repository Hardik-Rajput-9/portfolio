"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, Stage, OrbitControls } from "@react-three/drei";

// 1. The actual model loader component
function GLTFModel({ url }: { url: string }) {
  // useGLTF automatically caches the model so it doesn't redownload on re-renders
  const { scene } = useGLTF(url);
  return <primitive object={scene} />;
}

// 2. The Canvas wrapper that provides the 3D environment
export default function ModelViewer({ modelUrl }: { modelUrl: string }) {
  return (
    <div className="w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden border border-theme-border bg-[#050505] shadow-2xl relative cursor-grab active:cursor-grabbing">
      {/* Fallback loading state while the .glb downloads */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <p className="font-mono text-xs text-theme-muted uppercase tracking-widest animate-pulse">
          Loading 3D Assets...
        </p>
      </div>

      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ fov: 45 }}
        className="relative z-10"
      >
        <Suspense fallback={null}>
          {/* Stage automatically centers the model and applies a soft studio environment */}
          <Stage environment="city" intensity={0.5} adjustCamera={1.2}>
            <GLTFModel url={modelUrl} />
          </Stage>
        </Suspense>

        {/* Allows the user to rotate and zoom the model smoothly */}
        <OrbitControls
          makeDefault
          autoRotate
          autoRotateSpeed={1}
          enablePan={false}
          minDistance={2}
          maxDistance={10}
        />
      </Canvas>
    </div>
  );
}
