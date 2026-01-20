"use client";

import { useRef, useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { TransformControls } from '@react-three/drei';
import * as THREE from 'three';

interface FurnitureProps {
    id: string;
    type: string;
    position: [number, number, number];
    rotation: [number, number, number];
    isSelected: boolean;
    onSelect: () => void;
    onUpdate: (id: string, position: [number, number, number], rotation: [number, number, number]) => void;
}

export default function Furniture({ id, type, position, rotation, isSelected, onSelect, onUpdate }: FurnitureProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const orbitControls = useThree((state) => state.controls) as any;

    useEffect(() => {
        if (isSelected && orbitControls) {
            orbitControls.enabled = false;
        } else if (orbitControls) {
            orbitControls.enabled = true;
        }
    }, [isSelected, orbitControls]);

    return (
        <>
            {isSelected && (
                <TransformControls
                    object={meshRef as any}
                    mode="translate"
                    showY={false}
                    onChange={() => {
                        if (meshRef.current) {
                            // Wall Collision Detection (Clamping)
                            const LIMIT_X = 4.2; // Room width 10, wall thickness 0.2, object width ~0.5
                            const LIMIT_Z_BACK = -3.2; // Back wall at -4
                            const LIMIT_Z_FRONT = 3.5; // Front floor edge at 4

                            if (meshRef.current.position.x > LIMIT_X) meshRef.current.position.x = LIMIT_X;
                            if (meshRef.current.position.x < -LIMIT_X) meshRef.current.position.x = -LIMIT_X;
                            if (meshRef.current.position.z < LIMIT_Z_BACK) meshRef.current.position.z = LIMIT_Z_BACK;
                            if (meshRef.current.position.z > LIMIT_Z_FRONT) meshRef.current.position.z = LIMIT_Z_FRONT;
                        }
                    }}
                    onMouseUp={() => {
                        if (meshRef.current) {
                            onUpdate(
                                id,
                                [meshRef.current.position.x, meshRef.current.position.y, meshRef.current.position.z],
                                [meshRef.current.rotation.x, meshRef.current.rotation.y, meshRef.current.rotation.z]
                            );
                        }
                    }}
                />
            )}

            <mesh
                ref={meshRef}
                position={position}
                rotation={rotation}
                onClick={(e) => {
                    e.stopPropagation();
                    onSelect();
                }}
            >
                {type === 'chair' && (
                    <boxGeometry args={[0.5, 0.5, 0.5]} />
                )}
                {type === 'table' && (
                    <cylinderGeometry args={[0.5, 0.5, 0.8, 32]} />
                )}
                {type === 'bed' && (
                    <boxGeometry args={[1, 0.4, 2]} />
                )}

                <meshStandardMaterial color={isSelected ? "hotpink" : (type === 'chair' ? 'orange' : type === 'table' ? 'skyblue' : 'white')} />
            </mesh>
        </>
    );
}
