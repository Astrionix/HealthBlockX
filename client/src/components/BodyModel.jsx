
import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Float } from '@react-three/drei';

function BodyPart({ position, args, color, name, onClick, hoveredPart }) {
    const mesh = useRef();
    const [hover, setHover] = useState(false);

    useFrame((state) => {
        if (hover || hoveredPart === name) {
            mesh.current.rotation.x += 0.01;
            mesh.current.scale.x = 1.1;
            mesh.current.scale.y = 1.1;
            mesh.current.scale.z = 1.1;
        } else {
            mesh.current.scale.x = 1;
            mesh.current.scale.y = 1;
            mesh.current.scale.z = 1;
        }
    });

    return (
        <mesh
            ref={mesh}
            position={position}
            onClick={(e) => { e.stopPropagation(); onClick(name); }}
            onPointerOver={(e) => { e.stopPropagation(); setHover(true); }}
            onPointerOut={() => setHover(false)}
        >
            <capsuleGeometry args={args} /> {/* Radius, Length */}
            <meshStandardMaterial
                color={hover || hoveredPart === name ? "#0ea5e9" : color}
                emissive={hover || hoveredPart === name ? "#0ea5e9" : "#000"}
                emissiveIntensity={0.5}
                roughness={0.3}
                metalness={0.8}
                transparent
                opacity={0.9}
            />
            {hover && (
                <Html distanceFactor={10}>
                    <div className="bg-black/80 text-sky-400 px-2 py-1 rounded border border-sky-500/50 text-xs font-mono whitespace-nowrap backdrop-blur-md">
                        {name}
                    </div>
                </Html>
            )}
        </mesh>
    );
}

const BodyModel = ({ onPartSelect, selectedPart }) => {
    return (
        <div className="h-[400px] w-full bg-slate-900/50 rounded-2xl border border-slate-700 relative overflow-hidden">
            <div className="absolute top-4 left-4 z-10 pointer-events-none">
                <h3 className="text-gray-400 text-xs font-bold tracking-widest uppercase">Bio-Digital Twin</h3>
                <p className="text-sky-500 font-mono text-xs">interactive_mode: ON</p>
            </div>
            <Canvas camera={{ position: [0, 0, 8], fov: 40 }}>
                <ambientLight intensity={0.5} />
                <pointLight position={[10, 10, 10]} intensity={1} />
                <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
                    <group position={[0, -1, 0]}>
                        {/* Head */}
                        <BodyPart position={[0, 3.2, 0]} args={[0.7, 0.8]} color="#475569" name="Brain / Head" onClick={onPartSelect} hoveredPart={selectedPart} />

                        {/* Torso (Upper) - Lungs/Heart */}
                        <BodyPart position={[0, 1.5, 0]} args={[0.9, 1.8]} color="#334155" name="Chest (Heart/Lungs)" onClick={onPartSelect} hoveredPart={selectedPart} />

                        {/* Torso (Lower) - Stomach */}
                        <BodyPart position={[0, -0.5, 0]} args={[0.85, 1.5]} color="#334155" name="Abdomen" onClick={onPartSelect} hoveredPart={selectedPart} />

                        {/* Arms */}
                        <BodyPart position={[-1.4, 1.5, 0]} args={[0.35, 2]} color="#475569" name="Right Arm" onClick={onPartSelect} hoveredPart={selectedPart} />
                        <BodyPart position={[1.4, 1.5, 0]} args={[0.35, 2]} color="#475569" name="Left Arm" onClick={onPartSelect} hoveredPart={selectedPart} />

                        {/* Legs */}
                        <BodyPart position={[-0.6, -3, 0]} args={[0.4, 2.5]} color="#475569" name="Right Leg" onClick={onPartSelect} hoveredPart={selectedPart} />
                        <BodyPart position={[0.6, -3, 0]} args={[0.4, 2.5]} color="#475569" name="Left Leg" onClick={onPartSelect} hoveredPart={selectedPart} />
                    </group>
                </Float>
                <OrbitControls enableZoom={false} autoRotate={false} />
            </Canvas>
        </div>
    );
};

export default BodyModel;
