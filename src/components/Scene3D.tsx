"use client";

import { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Grid } from '@react-three/drei';
import Room from './Room';
import Furniture from './Furniture';

interface Scene3DProps {
    segment: string;
    items: Array<{ id: string; type: string; position: [number, number, number]; rotation: [number, number, number] }>;
    setItems: (items: any) => void;
}

export default function Scene3D({ segment, items, setItems }: Scene3DProps) {
    const [selectedId, setSelectedId] = useState<string | null>(null);

    const handleUpdate = (id: string, newPos: [number, number, number], newRot: [number, number, number]) => {
        setItems((prev: any[]) => prev.map((item) =>
            item.id === id ? { ...item, position: newPos, rotation: newRot } : item
        ));
    };

    return (
        <Canvas camera={{ position: [5, 5, 5], fov: 50 }} onPointerMissed={() => setSelectedId(null)}>
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />

            <Room segment={segment} />

            <Grid infiniteGrid fadeDistance={30} sectionColor="#4f4f4f" cellColor="#888" position={[0, -2.01, 0]} />

            {items.map((item) => (
                <Furniture
                    key={item.id}
                    {...item}
                    isSelected={item.id === selectedId}
                    onSelect={() => setSelectedId(item.id)}
                    onUpdate={handleUpdate}
                />
            ))}

            <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2} />
            <Environment preset="city" />
        </Canvas>
    );
}
